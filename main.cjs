const { app, BrowserWindow, shell } = require("electron")
const path = require("node:path")
const fs = require("node:fs")

const devUrl = process.env.BELL_APP_URL
const distIndex = path.resolve(__dirname, "..", "bell", "dist", "index.html")

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 820,
    minWidth: 900,
    minHeight: 600,
    title: "Bell",
    backgroundColor: "#111113",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  })

  // Open outside links in the system browser, not inside the app window.
  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: "deny" }
  })

  if (devUrl) {
    win.loadURL(devUrl)
  } else if (fs.existsSync(distIndex)) {
    win.loadFile(distIndex)
  } else {
    win.loadURL(
      "data:text/html," +
        encodeURIComponent(
          "<body style='font-family:sans-serif;padding:2rem'><h2>Bell web app is not built yet</h2><p>Run <code>npm run build</code> in the <code>bell</code> repo, then start this app again.</p></body>",
        ),
    )
  }
}

app.whenReady().then(() => {
  createWindow()
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit()
})
