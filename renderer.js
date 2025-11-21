async function displaySystemInfo() {

    const info = await window.electronAPI.getSystemInfo();

    /*TODO: Change any information that is need through this. 
    any values that we want to display would have to be changed throught
    here. 
    */
    document.getElementById('platform').innerText = info.coreName;
    document.getElementById('arch').innerText = info.release;
    document.getElementById('cpus').innerText = info.cpus;
    document.getElementById('memory').innerText = info.totalMemory;
}

displaySystemInfo();