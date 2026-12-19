
const bootScreen = document.getElementById("boot-screen");
const desktop = document.getElementById("desktop");
const startButton = document.getElementById("start-button");

const appWindow = document.getElementById("app-window");
const windowTitle = document.getElementById("window-title");
const windowContent = document.getElementById("window-content");

let sensorTimer = null;

// SYSTEM CLOCK
function updateClock() {
    const now = new Date();

    const time = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

    document.getElementById("system-time").textContent = time;
    document.getElementById("taskbar-time").textContent = time;
}

updateClock();
setInterval(updateClock, 1000);

// START RECOS
startButton.addEventListener("click", () => {
    bootScreen.classList.add("hidden");
    desktop.classList.remove("hidden");
});

// STOP SIMULATION WHEN CLOSING AN APP
function stopSensorSimulation() {
    if (sensorTimer !== null) {
        clearInterval(sensorTimer);
        sensorTimer = null;
    }
}

// APPLICATION CONTENT
function openApp(app) {
    stopSensorSimulation();

    const applications = {
        files: {
            title: "RecOS File Manager",
            content: `
                <h3>My Workspace</h3>
                <div class="app-card">📁 Documents</div>
                <div class="app-card">📁 Projects</div>
                <div class="app-card">📁 Engineering</div>
                <div class="app-card">📁 Downloads</div>
                <p>File Manager interface preview.</p>
            `
        },

        terminal: {
            title: "RecOS Terminal",
            content: `
                <h3>System Command Terminal</h3>
                <div id="terminal-output" class="terminal-output">RecOS Terminal v0.1
Type help to see available commands.</div>
                <input id="terminal-input" class="terminal-input"
                       placeholder="Enter a command..." />
                <button id="run-command" class="action-button">
                    Execute
                </button>
            `
        },

        developer: {
            title: "RecOS Developer Studio",
            content: `
                <h3>Code Workspace</h3>
                <p>Programming environment preview.</p>
                <textarea id="code-editor" class="code-editor"
                    spellcheck="false">#include <stdio.h>

int main() {
    printf("Welcome to RecOS!\\n");
    return 0;
}</textarea>
                <p>
                    <button id="check-code" class="action-button">
                        Check project
                    </button>
                </p>
                <p id="code-status">C development workspace ready.</p>
                <small>Native compilation will be added with our
                C/C++ development toolchain.</small>
            `
        },

        engineering: {
            title: "RecOS Engineering Centre",
            content: `
                <h3>Virtual Sensor Laboratory</h3>
                <p>Simulated temperature sensor</p>
                <div class="app-card">
                    <div id="sensor-value" class="sensor-value">
                        25.0 °C
                    </div>
                    <small id="sensor-status">Simulation stopped</small>
                </div>
                <button id="start-sensor" class="action-button">
                    Start Simulation
                </button>
            `
        },

        settings: {
            title: "RecOS System Settings",
            content: `
                <h3>Personalisation</h3>
                <div class="app-card">
                    <p>Interface appearance</p>
                    <button id="theme-button" class="action-button">
                        Toggle Light / Dark Theme
                    </button>
                </div>
                <div class="app-card">
                    <p>Operating System: RecOS</p>
                    <p>Version: 0.1 Prototype</p>
                    <p>Environment: Web Desktop</p>
                </div>
            `
        }
    };

    const selected = applications[app];

    if (!selected) return;

    windowTitle.textContent = selected.title;
    windowContent.innerHTML = selected.content;
    appWindow.classList.remove("hidden");

    // TERMINAL COMMANDS
    if (app === "terminal") {
        const input = document.getElementById("terminal-input");
        const output = document.getElementById("terminal-output");
        const runButton = document.getElementById("run-command");

        function executeCommand() {
            const command = input.value.trim().toLowerCase();

            const commands = {
                help: "Commands: help, about, date, status, clear",
                about: "RecOS v0.1 - Personal Computing Environment.",
                date: new Date().toString(),
                status: "RecOS web desktop is running.",
                clear: ""
            };

            if (command === "clear") {
                output.textContent = "";
            } else {
                output.textContent +=
                    "\n\nrecos> " + command +
                    "\n" + (commands[command] || "Command not recognised. Type help.");
            }

            input.value = "";
        }

        runButton.addEventListener("click", executeCommand);

        input.addEventListener("keydown", event => {
            if (event.key === "Enter") executeCommand();
        });
    }

    // DEVELOPER STUDIO
    if (app === "developer") {
        document.getElementById("check-code")
            .addEventListener("click", () => {
                document.getElementById("code-status").textContent =
                    "Code editor is working. Native C compilation is not yet configured.";
            });
    }

    // ENGINEERING SIMULATION
    if (app === "engineering") {
        const button = document.getElementById("start-sensor");

        button.addEventListener("click", () => {
            if (sensorTimer !== null) {
                stopSensorSimulation();
                button.textContent = "Start Simulation";
                document.getElementById("sensor-status").textContent =
                    "Simulation stopped";
                return;
            }

            button.textContent = "Stop Simulation";
            document.getElementById("sensor-status").textContent =
                "Simulation running";

            sensorTimer = setInterval(() => {
                const reading = (20 + Math.random() * 15).toFixed(1);

                document.getElementById("sensor-value").textContent =
                    reading + " °C";
            }, 1000);
        });
    }

    // DISPLAY SETTINGS
    if (app === "settings") {
        document.getElementById("theme-button")
            .addEventListener("click", () => {
                document.body.classList.toggle("light-mode");
            });
    }
}

// OPEN APPLICATIONS
document.querySelectorAll(".app-icon").forEach(button => {
    button.addEventListener("click", () => {
        openApp(button.dataset.app);
    });
});

// CLOSE APPLICATION WINDOW
function closeApp() {
    appWindow.classList.add("hidden");
    stopSensorSimulation();
}

document.getElementById("close-window")
    .addEventListener("click", closeApp);

// HOME BUTTON
document.getElementById("home-button")
    .addEventListener("click", closeApp);

console.log("RecOS v0.1 initialized.");
