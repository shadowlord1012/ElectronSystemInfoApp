async function displaySystemInfo() {
    try {
        const info = await window.electronAPI.getSystemInfo();

        // CPU Information
        document.getElementById('coreName').innerText = info.coreName || '-';
        document.getElementById('cpus').innerText = info.cpus || '-';
        document.getElementById('coreSpeed').innerHTML = info.coreSpeed 
            ? `${info.coreSpeed} <span class="unit">MHz</span>` 
            : '-';

        // Memory Information
        const totalMemoryGB = (parseFloat(info.totalMemory) / 1024).toFixed(2);
        const usedMemoryGB = (parseFloat(info.usedMemory) / 1024).toFixed(2);
        const freeMemoryGB = (parseFloat(info.freeMemory) / 1024).toFixed(2);
        
        document.getElementById('totalMemory').innerText = `${totalMemoryGB} GB`;
        document.getElementById('usedMemory').innerText = `${usedMemoryGB} GB`;
        document.getElementById('freeMemory').innerText = `${freeMemoryGB} GB`;

        // Memory Progress Bar
        const memoryPercent = ((parseFloat(info.usedMemory) / parseFloat(info.totalMemory)) * 100).toFixed(1);
        const progressFill = document.getElementById('memoryProgress');
        const progressText = document.getElementById('memoryPercent');
        
        if (progressFill && progressText) {
            progressFill.style.width = `${memoryPercent}%`;
            progressText.innerText = `${memoryPercent}%`;
        }

        // Operating System Information
        document.getElementById('platform').innerText = info.platform || '-';
        document.getElementById('type').innerText = formatOSType(info.type) || '-';
        document.getElementById('release').innerText = info.release || '-';
        document.getElementById('versionNumber').innerText = info.versionNumber || '-';

        // System Information
        document.getElementById('arch').innerText = formatArchitecture(info.arch) || '-';
        document.getElementById('hostName').innerText = info.hostName || '-';
        document.getElementById('hostname').innerText = info.hostName || 'System';
        document.getElementById('upTime').innerText = formatUptime(info.upTime) || '-';

    } catch (error) {
        console.error('Error fetching system info:', error);
        // Set all fields to show error state
        document.querySelectorAll('.stat-value').forEach(el => {
            if (el.innerText === '-') {
                el.innerText = 'Error';
            }
        });
    }
}

function formatOSType(type) {
    const osTypes = {
        'Windows_NT': 'Windows',
        'Darwin': 'macOS',
        'Linux': 'Linux'
    };
    return osTypes[type] || type;
}

function formatArchitecture(arch) {
    const archMap = {
        'x64': 'x64 (64-bit)',
        'arm64': 'ARM64',
        'ia32': 'x86 (32-bit)'
    };
    return archMap[arch] || arch;
}

function formatUptime(seconds) {
    if (!seconds) return '-';
    
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    let uptimeStr = '';
    if (days > 0) {
        uptimeStr += `${days}d `;
    }
    if (hours > 0) {
        uptimeStr += `${hours}h `;
    }
    if (minutes > 0 || uptimeStr === '') {
        uptimeStr += `${minutes}m`;
    }
    
    return uptimeStr.trim() || '0m';
}

displaySystemInfo();
