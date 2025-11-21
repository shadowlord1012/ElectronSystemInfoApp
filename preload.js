const {contextBridge} = require('electron');
const {ipcRenderer} = require('electron/renderer');

contextBridge.exposeInMainWorld('electronAPI',  {
    cpuUsage: () => process.getCPUUsage().percentCPUUsage,
    cpuUpTime: () => process.getCPUUsage().cumulativeCPUUsage,
    OSVersion: () => process.getSystemVersion(),
    totalMem: () => process.getSystemMemoryInfo().total,
    freeMem: () => process.getSystemMemoryInfo().free,
    getSystemInfo: () => ipcRenderer.invoke('get-system-info'),
});