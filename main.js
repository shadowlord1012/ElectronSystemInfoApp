//Required Plugins 
const {app, BrowserWindow, ipcMain} = require('electron');
const path = require('node:path');
const os = require('os'); 



//Create the window
const createWindow = () =>{
    //sets the window size
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            preload: path.join(__dirname,'preload.js')
        },
    })

    win.loadFile('index.html');
}

//Runs the app when it is ready vs when it is on
app.whenReady().then(() =>{

    ipcMain.handle('get-system-info', async () => {
        return {
            platform: os.platform(), //What plateform is running
            release: os.release(), //The release Number
            versionNumber: os.version(), //Version of the OS
            arch: os.arch(), //Architecture of the OS 
            cpus: os.cpus().length, //Number of Cores
            totalMemory: (os.totalmem() / 1024 / 1024).toFixed(2), // Total Ram in MB
            freeMemory: (os.freemem() / 1024 / 1024).toFixed(2), //Free Ram in MB
            usedMemory: ((os.totalmem()-os.freemem())/ 1024 / 1024).toFixed(2), //Used Ram in MB
            upTime: os.uptime(), //Up time of the system in Seconds
            hostName: os.hostname(), //The host name of the OS
            coreName: os.cpus()[0].model, //Name of the cpu installed
            coreSpeed: os.cpus()[0].speed, //How fast the cpu is
            type: os.type(), //Type of OS ("Windows_NT, Linux, Darwin")
        };
    });


    //creates the window
    createWindow();

    //Activating the app when no windows are available
    app.on('activate', () => {
        if(BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

//Since macOs apps can continue running even without a window open
app.on('window-all-closed', () =>{
    if(process.platform !== 'darwin')
        app.quit();
});