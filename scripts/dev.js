const { spawn } = require('child_process');
const path = require('path');

function runService(name, command, cwd) {
    console.log(`[${name}] Starting...`);
    const [cmd, ...args] = command.split(' ');
    const process = spawn(cmd, args, { 
        cwd: path.resolve(__dirname, '..', cwd),
        shell: true,
        stdio: 'inherit'
    });

    process.on('error', (err) => {
        console.error(`[${name}] Fallied to start:`, err);
    });

    process.on('close', (code) => {
        console.log(`[${name}] Exited with code ${code}`);
    });
}

// Start Backend first
runService('Backend', 'npm run dev', 'apps/backend');

// Start Frontend
runService('Web', 'npm run dev', 'apps/web');
