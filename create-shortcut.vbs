Set oWS = WScript.CreateObject("WScript.Shell")
Set oFSO = CreateObject("Scripting.FileSystemObject")

' Paths
sDesktop = oWS.SpecialFolders("Desktop")
sAppDir = oFSO.GetParentFolderName(WScript.ScriptFullName)
sBatPath = sAppDir & "\start.bat"
sIconPath = sAppDir & "\icon.ico"
sShortcutPath = sDesktop & "\pi hehe.lnk"

' Create shortcut
Set oLink = oWS.CreateShortcut(sShortcutPath)
oLink.TargetPath = sBatPath
oLink.WorkingDirectory = sAppDir
oLink.IconLocation = sIconPath
oLink.Description = "Pi Agent Desktop"
oLink.Save

WScript.Echo "Shortcut created on desktop: " & sShortcutPath
