const { app, BrowserWindow, shell } = require("electron");
const path = require("path");
const { spawn } = require("child_process");
const net = require("net");

// ============================================================================
// Configuration
// ============================================================================

const APP_NAME = "pi hehe";
const DEFAULT_WIDTH = 1280;
const DEFAULT_HEIGHT = 800;
const STARTUP_TIMEOUT_MS = 30_000;

// ============================================================================
// Find a free port
// ============================================================================

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.listen(0, "127.0.0.1", () => {
      const port = server.address().port;
      server.close(() => resolve(port));
    });
    server.on("error", reject);
  });
}

// ============================================================================
// Find pi-web installation
// ============================================================================

function findPiWebDir() {
  // Try globally installed pi-web first
  const globalPaths = [
    path.join(process.env.APPDATA || "", "npm", "node_modules", "@agegr", "pi-web"),
    path.join(process.env.ProgramFiles || "", "nodejs", "node_modules", "@agegr", "pi-web"),
    // Common Node.js installation paths
    "D:\\node\\node-v24.16.0-win-x64\\node_modules\\@agegr\\pi-web",
    "C:\\node\\node_modules\\@agegr\\pi-web",
  ];

  for (const p of globalPaths) {
    try {
      require.resolve(path.join(p, "package.json"));
      return p;
    } catch {
      // Continue searching
    }
  }

  // Fallback to require.resolve (works if installed as dependency)
  try {
    return path.dirname(require.resolve("@agegr/pi-web/package.json"));
  } catch {
    throw new Error(
      "Could not find pi-web installation. Please install it globally:\n" +
      "  npm install -g @agegr/pi-web"
    );
  }
}

// ============================================================================
// Start pi-web Next.js server
// ============================================================================

async function startPiWebServer(port) {
  const piWebDir = findPiWebDir();
  console.log("Found pi-web at:", piWebDir);
  const nextBin = require.resolve("next/dist/bin/next", { paths: [piWebDir] });

  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [nextBin, "start", "-p", String(port)], {
      cwd: piWebDir,
      stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, NODE_ENV: "production" },
    });

    let started = false;
    const timeout = setTimeout(() => {
      if (!started) {
        child.kill();
        reject(new Error(`pi-web server failed to start within ${STARTUP_TIMEOUT_MS}ms`));
      }
    }, STARTUP_TIMEOUT_MS);

    child.stdout.on("data", (chunk) => {
      const text = chunk.toString();
      console.log("[pi-web]", text.trim());
      if (!started && text.includes("Ready")) {
        started = true;
        clearTimeout(timeout);
        resolve(child);
      }
    });

    child.stderr.on("data", (chunk) => {
      console.error("[pi-web:err]", chunk.toString().trim());
    });

    child.on("error", (err) => {
      if (!started) {
        clearTimeout(timeout);
        reject(err);
      }
    });

    child.on("exit", (code) => {
      if (!started) {
        clearTimeout(timeout);
        reject(new Error(`pi-web exited with code ${code}`));
      }
    });
  });
}

// ============================================================================
// Create main window
// ============================================================================

function createWindow(port) {
  const iconPath = path.join(__dirname, "icon.png");

  const win = new BrowserWindow({
    width: DEFAULT_WIDTH,
    height: DEFAULT_HEIGHT,
    title: APP_NAME,
    icon: iconPath,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      nodeIntegration: false,
      contextIsolation: true,
    },
    // Frameless options (commented out - use native frame for now)
    // frame: false,
    // titleBarStyle: "hiddenInset",
  });

  // Load pi-web
  win.loadURL(`http://127.0.0.1:${port}`);

  // Open external links in system browser
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("http://127.0.0.1")) {
      return { action: "allow" };
    }
    shell.openExternal(url);
    return { action: "deny" };
  });

  // DevTools: Ctrl+Shift+I or F12
  win.webContents.on("before-input-event", (_event, input) => {
    if (input.key === "F12" || (input.control && input.shift && input.key === "I")) {
      win.webContents.toggleDevTools();
    }
  });

  return win;
}

// ============================================================================
// App lifecycle
// ============================================================================

let serverProcess = null;
let mainWindow = null;

app.whenReady().then(async () => {
  try {
    console.log("Starting pi-web server...");
    const port = await getFreePort();
    serverProcess = await startPiWebServer(port);
    console.log(`pi-web server running on http://127.0.0.1:${port}`);

    mainWindow = createWindow(port);

    // macOS: re-create window when dock icon clicked
    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        mainWindow = createWindow(port);
      }
    });
  } catch (err) {
    console.error("Failed to start:", err);
    app.quit();
  }
});

// Quit when all windows closed (except macOS)
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

// Cleanup server on quit
app.on("before-quit", () => {
  if (serverProcess) {
    console.log("Stopping pi-web server...");
    serverProcess.kill();
    serverProcess = null;
  }
});
