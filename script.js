/* -------------------------------------------------------------
   RETRO-MODERN PORTFOLIO CORE SYSTEM
   - BIOS boot animation
   - Synthwave Canvas grid engine
   - 8-bit dynamic Web Audio synthesizer
   - Draggable & stackable desktop window manager
   - Terminal-based interactive wizard contact form
   - Astro Catcher pixel mini-game
   - Handheld GameBoy controller & screen navigator
------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
    // State management
    const state = {
        bootComplete: false,
        theme: "win95",
        audioMuted: false,
        crtEnabled: true,
        activeWindows: new Set(),
        focusedWindow: null,
        zIndexCounter: 10,
        projects: [
            { id: 1, title: "Pro_Manage_Bot.exe", category: "ai", desc: "AI-powered project management assistant that integrates with Jira to deliver explainable, human-approved recommendations.", tech: "Agentic AI, Flask, MongoDB", link: "#" },
            { id: 2, title: "PPE_Detection.exe", category: "ai", desc: "Real-time safety compliance system that detects missing protective equipment on construction sites using YOLOv8.", tech: "YOLOv8, Deep Learning, Computer Vision", link: "#" },
            { id: 3, title: "Smile_Capture.exe", category: "ai", desc: "Smile-detection model integrated with OpenCV for automatic real-time image capture under varied lighting conditions.", tech: "OpenCV, ML, Python", link: "#" },
            { id: 4, title: "Movie_Recommender.exe", category: "ai", desc: "Personalised movie recommendations using User-User and Item-Item collaborative filtering on the MovieLens dataset.", tech: "Collaborative Filtering, Scikit-learn", link: "#" },
            { id: 5, title: "EV_Station_Analysis.exe", category: "data", desc: "Clustering-based analysis to identify optimal locations for solar-powered EV charging stations using real infrastructure data.", tech: "Clustering, Data Analysis, Python", link: "#" },
            { id: 6, title: "CV_QA_Bot.exe", category: "nlp", desc: "RAG-powered assistant that answers questions from your CV and tells you if it's a strong fit for a given job.", tech: "RAG, LangChain/LlamaIndex, Vector DB", link: "#" }
        ],
        contactWizard: {
            step: 0,
            data: { name: "", email: "", message: "" }
        }
    };

    // Initialize systems
    initBIOS();
    initClock();
    initCanvasBg();
    initSoundSynth();
    initWindowManager();
    initProjectsGrid();
    initTerminalContact();
    initRetroGame();
    initHandheldControls();

    /* ==========================================
       BIOS BOOT LOADER
       ========================================== */
    function initBIOS() {
        const memoryCounter = document.getElementById("memory-counter");
        const bootScreen = document.getElementById("boot-screen");
        const bootButton = document.getElementById("boot-button");

        // Simulate RAM checking
        let currentMem = 0;
        const targetMem = 65536;
        const speed = 1500; // ms to complete
        const start = performance.now();

        function updateMemory(timestamp) {
            const elapsed = timestamp - start;
            const progress = Math.min(elapsed / speed, 1);
            currentMem = Math.floor(progress * targetMem);
            memoryCounter.textContent = currentMem.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(updateMemory);
            } else {
                memoryCounter.textContent = targetMem.toLocaleString() + " OK";
                bootButton.style.opacity = 1;
            }
        }
        requestAnimationFrame(updateMemory);

        // Click to boot
        const bootTrigger = () => {
            if (state.bootComplete) return;
            state.bootComplete = true;
            
            // Play boot sweep sound
            playSynthSound("boot");

            // Fade boot screen out
            bootScreen.style.transform = "scale(1.1)";
            bootScreen.style.opacity = "0";
            setTimeout(() => {
                bootScreen.style.display = "none";
                // Open main welcome program
                openWindow("win-about");
            }, 800);
        };

        bootButton.addEventListener("click", bootTrigger);
        window.addEventListener("keydown", (e) => {
            if (!state.bootComplete) bootTrigger();
        });
    }

    /* ==========================================
       LIVE SYSTEM CLOCK
       ========================================== */
    function initClock() {
        const clockEl = document.getElementById("system-clock");
        function updateTime() {
            const date = new Date();
            let hours = date.getHours();
            const minutes = date.getMinutes().toString().padStart(2, "0");
            const ampm = hours >= 12 ? "PM" : "AM";
            hours = hours % 12;
            hours = hours ? hours : 12; // key hours 0 to 12
            clockEl.textContent = `${hours}:${minutes} ${ampm}`;
        }
        setInterval(updateTime, 1000);
        updateTime();
    }

    /* ==========================================
       8-BIT WEB AUDIO SYNTHESIZER
       ========================================== */
    let audioCtx = null;

    function initSoundSynth() {
        // Toggle Audio state via taskbar
        const audioBtn = document.getElementById("tray-audio-toggle");
        audioBtn.addEventListener("click", () => {
            state.audioMuted = !state.audioMuted;
            audioBtn.textContent = state.audioMuted ? "🔇" : "🔊";
            playSynthSound("click");
        });
    }

    function playSynthSound(type) {
        if (state.audioMuted) return;

        // Lazy initialize AudioContext on interaction
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }

        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        const now = audioCtx.currentTime;

        if (type === "click") {
            // Crisp high-frequency pixel tap
            osc.type = "triangle";
            osc.frequency.setValueAtTime(1200, now);
            osc.frequency.exponentialRampToValueAtTime(100, now + 0.08);
            gainNode.gain.setValueAtTime(0.15, now);
            gainNode.gain.linearRampToValueAtTime(0.01, now + 0.08);
            osc.start(now);
            osc.stop(now + 0.08);
        } 
        else if (type === "open") {
            // Ascending pixel chime
            osc.type = "square";
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.setValueAtTime(554.37, now + 0.06);
            osc.frequency.setValueAtTime(659.25, now + 0.12);
            osc.frequency.setValueAtTime(880, now + 0.18);
            gainNode.gain.setValueAtTime(0.08, now);
            gainNode.gain.linearRampToValueAtTime(0.01, now + 0.28);
            osc.start(now);
            osc.stop(now + 0.28);
        }
        else if (type === "close") {
            // Descending chime
            osc.type = "square";
            osc.frequency.setValueAtTime(659.25, now);
            osc.frequency.setValueAtTime(523.25, now + 0.08);
            osc.frequency.setValueAtTime(392, now + 0.16);
            gainNode.gain.setValueAtTime(0.08, now);
            gainNode.gain.linearRampToValueAtTime(0.01, now + 0.24);
            osc.start(now);
            osc.stop(now + 0.24);
        }
        else if (type === "error") {
            // Retro buzz
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(150, now);
            osc.frequency.exponentialRampToValueAtTime(80, now + 0.3);
            gainNode.gain.setValueAtTime(0.15, now);
            gainNode.gain.linearRampToValueAtTime(0.01, now + 0.3);
            osc.start(now);
            osc.stop(now + 0.3);
        }
        else if (type === "success") {
            // Uplifting melody
            osc.type = "triangle";
            osc.frequency.setValueAtTime(523.25, now); // C5
            osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
            osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
            osc.frequency.setValueAtTime(1046.50, now + 0.24); // C6
            gainNode.gain.setValueAtTime(0.12, now);
            gainNode.gain.linearRampToValueAtTime(0.01, now + 0.4);
            osc.start(now);
            osc.stop(now + 0.4);
        }
        else if (type === "boot") {
            // Chiptune power sweep chord
            const osc2 = audioCtx.createOscillator();
            const gain2 = audioCtx.createGain();
            osc2.connect(gain2);
            gain2.connect(audioCtx.destination);

            osc.type = "square";
            osc2.type = "triangle";

            // Root chord
            osc.frequency.setValueAtTime(261.63, now); // C4
            osc.frequency.exponentialRampToValueAtTime(523.25, now + 0.5); // Sweeps up
            
            // Major third
            osc2.frequency.setValueAtTime(329.63, now); // E4
            osc2.frequency.exponentialRampToValueAtTime(659.25, now + 0.5);

            gainNode.gain.setValueAtTime(0.08, now);
            gainNode.gain.linearRampToValueAtTime(0.01, now + 0.6);

            gain2.gain.setValueAtTime(0.12, now);
            gain2.gain.linearRampToValueAtTime(0.01, now + 0.6);

            osc.start(now);
            osc2.start(now);
            osc.stop(now + 0.6);
            osc2.stop(now + 0.6);
        }
    }

    /* ==========================================
       SYNTHWAVE 3D GRID CANVAS ANIMATION
       ========================================== */
    function initCanvasBg() {
        const canvas = document.getElementById("desktop-bg-canvas");
        const ctx = canvas.getContext("2d");

        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        window.addEventListener("resize", () => {
            width = (canvas.width = window.innerWidth);
            height = (canvas.height = window.innerHeight);
        });

        let offset = 0;
        const gridSpeed = 1.5;

        function draw() {
            ctx.clearRect(0, 0, width, height);

            // Fetch dynamic theme colors
            let gridColor = "rgba(0, 0, 0, 0.15)";
            let glowColor = "transparent";
            let linesAmount = 18;

            if (state.theme === "neon") {
                gridColor = "#ff007f";
                glowColor = "#7a00ff";
            } else if (state.theme === "matrix") {
                gridColor = "rgba(0, 255, 51, 0.3)";
                glowColor = "rgba(0, 255, 51, 0.1)";
            } else if (state.theme === "gameboy") {
                gridColor = "#306230";
                glowColor = "transparent";
            } else {
                // Windows 95 Subtle Retro grid
                gridColor = "rgba(255, 255, 255, 0.25)";
            }

            // Draw Perspective Grid lines
            ctx.strokeStyle = gridColor;
            ctx.lineWidth = 2;

            if (state.theme === "neon" || state.theme === "matrix") {
                ctx.shadowColor = glowColor;
                ctx.shadowBlur = 10;
            } else {
                ctx.shadowBlur = 0;
            }

            const horizon = height * 0.45;

            // 1. Perspective Grid lines (Vertical lines originating from horizon center)
            const vanishingPointX = width / 2;
            const vanishingPointY = horizon;
            
            for (let i = -linesAmount; i <= linesAmount; i++) {
                const fraction = i / linesAmount;
                const endX = vanishingPointX + fraction * width * 1.5;
                
                ctx.beginPath();
                ctx.moveTo(vanishingPointX, vanishingPointY);
                ctx.lineTo(endX, height);
                ctx.stroke();
            }

            // 2. Scrolling Horizontal lines (speed up as they get closer to simulate depth)
            offset = (offset + gridSpeed) % 40;
            ctx.lineWidth = 1.5;

            for (let y = 0; y < 20; y++) {
                const norm = y / 20;
                // Exponential spacing function for depth
                const pos = Math.pow(norm, 2.5) * (height - horizon) + horizon + offset * (norm + 0.1);
                
                if (pos < height && pos > horizon) {
                    // Calculate alpha fade near horizon
                    const alpha = Math.min((pos - horizon) / 80, 1.0);
                    
                    ctx.save();
                    if (state.theme === "neon") {
                        ctx.strokeStyle = `rgba(255, 0, 127, ${alpha})`;
                    } else if (state.theme === "matrix") {
                        ctx.strokeStyle = `rgba(0, 255, 51, ${alpha * 0.6})`;
                    } else if (state.theme === "gameboy") {
                        ctx.strokeStyle = `rgba(48, 98, 48, ${alpha})`;
                    } else {
                        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.4})`;
                    }
                    
                    ctx.beginPath();
                    ctx.moveTo(0, pos);
                    ctx.lineTo(width, pos);
                    ctx.stroke();
                    ctx.restore();
                }
            }

            ctx.shadowBlur = 0; // reset shadow
            requestAnimationFrame(draw);
        }

        draw();
    }

    /* ==========================================
       DESKTOP WINDOW MANAGER
       ========================================== */
    function initWindowManager() {
        const container = document.getElementById("windows-container");
        const taskbarTasks = document.getElementById("taskbar-tasks");
        const startButton = document.getElementById("start-button");
        const startMenu = document.getElementById("start-menu");
        
        // 1. Desktop Icon double-clicks
        document.querySelectorAll(".desktop-icon").forEach(icon => {
            icon.addEventListener("click", () => {
                playSynthSound("click");
                const winId = icon.getAttribute("data-window");
                openWindow(winId);
            });
        });

        // 2. Setup standard Window Controls
        document.querySelectorAll(".window").forEach(win => {
            const winId = win.id;

            // Handle titlebar dragging
            const titlebar = win.querySelector(".window-titlebar");
            titlebar.addEventListener("mousedown", (e) => startDrag(e, win));
            titlebar.addEventListener("touchstart", (e) => startDrag(e, win), { passive: false });

            // Close button
            win.querySelector(".win-btn-close").addEventListener("click", (e) => {
                e.stopPropagation();
                closeWindow(winId);
            });

            // Minimize button
            win.querySelector(".win-btn-minimize").addEventListener("click", (e) => {
                e.stopPropagation();
                minimizeWindow(winId);
            });

            // Maximize button
            win.querySelector(".win-btn-maximize").addEventListener("click", (e) => {
                e.stopPropagation();
                toggleMaximizeWindow(winId);
            });

            // Bring to focus on click
            win.addEventListener("mousedown", () => {
                focusWindow(winId);
            });
        });

        // 3. Start button toggle
        startButton.addEventListener("click", (e) => {
            e.stopPropagation();
            playSynthSound("click");
            startMenu.classList.toggle("hidden");
            startButton.classList.toggle("active-pressed");
        });

        // Close start menu on clicks outside
        document.addEventListener("click", () => {
            startMenu.classList.add("hidden");
            startButton.classList.remove("active-pressed");
        });

        startMenu.addEventListener("click", (e) => e.stopPropagation());

        // Theme Switchers
        document.querySelectorAll(".theme-option").forEach(opt => {
            opt.addEventListener("click", () => {
                const theme = opt.getAttribute("data-theme");
                changeTheme(theme);
                startMenu.classList.add("hidden");
                startButton.classList.remove("active-pressed");
            });
        });

        // CRT Toggle
        document.getElementById("tray-crt-toggle").addEventListener("click", () => {
            state.crtEnabled = !state.crtEnabled;
            if (state.crtEnabled) {
                document.body.classList.add("crt-effects-on");
            } else {
                document.body.classList.remove("crt-effects-on");
            }
            playSynthSound("click");
        });

        // Shutdown Simulation
        document.getElementById("start-menu-shutdown").addEventListener("click", () => {
            playSynthSound("error");
            startMenu.classList.add("hidden");
            startButton.classList.remove("active-pressed");
            
            // Shutting down overlay animation
            const overlay = document.createElement("div");
            overlay.style.position = "fixed";
            overlay.style.top = "0";
            overlay.style.left = "0";
            overlay.style.width = "100vw";
            overlay.style.height = "100vh";
            overlay.style.backgroundColor = "#000";
            overlay.style.zIndex = "99999";
            overlay.style.display = "flex";
            overlay.style.flexDirection = "column";
            overlay.style.alignItems = "center";
            overlay.style.justifyContent = "center";
            overlay.style.fontFamily = "var(--font-pixel-ui)";
            overlay.style.fontSize = "0.8rem";
            overlay.style.color = "#c0c0c0";
            
            overlay.innerHTML = `
                <p style="margin-bottom:15px;">IT IS NOW SAFE TO TURN OFF YOUR PORTFOLIO.</p>
                <button class="retro-btn" id="restart-sys-btn">REBOOT SYSTEM</button>
            `;
            document.body.appendChild(overlay);

            document.getElementById("restart-sys-btn").addEventListener("click", () => {
                location.reload();
            });
        });
    }

    // Window operations
    window.openWindow = function(winId) {
        const win = document.getElementById(winId);
        if (!win) return;

        playSynthSound("open");
        win.classList.remove("minimized");
        win.classList.add("active-window");
        state.activeWindows.add(winId);

        // Animate skills bars if Skills window is opened
        if (winId === "win-skills") {
            animateSkills();
        }

        focusWindow(winId);
        updateTaskbar();
    };

    function closeWindow(winId) {
        const win = document.getElementById(winId);
        if (!win) return;

        playSynthSound("close");
        win.classList.remove("active-window");
        win.classList.remove("focus-window");
        state.activeWindows.delete(winId);
        updateTaskbar();
    }

    function minimizeWindow(winId) {
        const win = document.getElementById(winId);
        if (!win) return;

        playSynthSound("click");
        win.classList.add("minimized");
        updateTaskbar();
    }

    function toggleMaximizeWindow(winId) {
        const win = document.getElementById(winId);
        if (!win) return;

        playSynthSound("click");
        win.classList.toggle("maximized");
    }

    function focusWindow(winId) {
        const win = document.getElementById(winId);
        if (!win) return;

        if (state.focusedWindow === winId) return;

        // Reset previous focused window styling
        if (state.focusedWindow) {
            const prev = document.getElementById(state.focusedWindow);
            if (prev) prev.classList.remove("focus-window");
        }

        state.zIndexCounter++;
        win.style.zIndex = state.zIndexCounter;
        win.classList.add("focus-window");
        state.focusedWindow = winId;
        
        updateTaskbar();
    }

    // Dragging Logic
    function startDrag(e, win) {
        // Stop drag if maximize mode
        if (win.classList.contains("maximized")) return;

        const event = e.type.startsWith("touch") ? e.touches[0] : e;
        const startX = event.clientX;
        const startY = event.clientY;
        const startLeft = parseInt(window.getComputedStyle(win).left, 10);
        const startTop = parseInt(window.getComputedStyle(win).top, 10);

        focusWindow(win.id);

        const doDrag = (moveEvt) => {
            const mEvent = moveEvt.type.startsWith("touch") ? moveEvt.touches[0] : moveEvt;
            const deltaX = mEvent.clientX - startX;
            const deltaY = mEvent.clientY - startY;

            // Keep bounds
            let finalLeft = startLeft + deltaX;
            let finalTop = startTop + deltaY;

            finalTop = Math.max(0, Math.min(finalTop, window.innerHeight - 80));
            finalLeft = Math.max(-100, Math.min(finalLeft, window.innerWidth - 100));

            win.style.left = `${finalLeft}px`;
            win.style.top = `${finalTop}px`;
        };

        const stopDrag = () => {
            document.removeEventListener("mousemove", doDrag);
            document.removeEventListener("mouseup", stopDrag);
            document.removeEventListener("touchmove", doDrag);
            document.removeEventListener("touchend", stopDrag);
        };

        document.addEventListener("mousemove", doDrag);
        document.addEventListener("mouseup", stopDrag);
        document.addEventListener("touchmove", doDrag, { passive: false });
        document.addEventListener("touchend", stopDrag);
    }

    // Sync taskbar tabs
    function updateTaskbar() {
        const taskbarTasks = document.getElementById("taskbar-tasks");
        taskbarTasks.innerHTML = "";

        state.activeWindows.forEach(winId => {
            const win = document.getElementById(winId);
            if (!win) return;

            const title = win.querySelector(".titlebar-text").textContent;
            
            const tab = document.createElement("button");
            tab.className = "taskbar-tab";
            if (state.focusedWindow === winId && !win.classList.contains("minimized")) {
                tab.classList.add("active-tab");
            }

            // Get small icon matching window
            const iconSpan = document.createElement("span");
            iconSpan.className = "taskbar-tab-icon " + win.querySelector(".titlebar-icon").className.split(" ")[1];

            const textSpan = document.createElement("span");
            textSpan.textContent = title.split(" - ")[0];

            tab.appendChild(iconSpan);
            tab.appendChild(textSpan);

            tab.addEventListener("click", () => {
                if (win.classList.contains("minimized")) {
                    openWindow(winId);
                } else if (state.focusedWindow === winId) {
                    minimizeWindow(winId);
                } else {
                    focusWindow(winId);
                }
            });

            taskbarTasks.appendChild(tab);
        });
    }

    // Change runtime theme color sets
    function changeTheme(themeName) {
        document.body.className = document.body.className.replace(/theme-\S+/g, `theme-${themeName}`);
        state.theme = themeName;
        playSynthSound("success");
    }

    // Animate Skills Bar Loading
    function animateSkills() {
        document.querySelectorAll(".skill-bar-fill").forEach(bar => {
            const target = bar.getAttribute("data-target");
            // Set initial state back to 0 then animate out
            bar.style.width = "0%";
            setTimeout(() => {
                bar.style.width = target;
            }, 100);
        });
    }

    /* ==========================================
       PROJECTS GRID BROWSER
       ========================================== */
    function initProjectsGrid() {
        const grid = document.getElementById("projects-grid-container");
        const sidebarItems = document.querySelectorAll(".tree-item");

        function renderProjects(category) {
            grid.innerHTML = "";
            const filtered = category === "all" 
                ? state.projects 
                : state.projects.filter(p => p.category === category);

            filtered.forEach(p => {
                const item = document.createElement("div");
                item.className = "project-item";
                item.innerHTML = `
                    <div class="project-icon"></div>
                    <div class="project-title">${p.title}</div>
                `;

                item.addEventListener("click", () => {
                    playSynthSound("open");
                    showProjectDetails(p);
                });

                grid.appendChild(item);
            });

            document.getElementById("projects-status-text").textContent = `${filtered.length} files detected`;
        }

        // Folder click triggers
        sidebarItems.forEach(item => {
            item.addEventListener("click", () => {
                playSynthSound("click");
                sidebarItems.forEach(i => i.classList.remove("active"));
                item.classList.add("active");
                renderProjects(item.getAttribute("data-folder"));
            });
        });

        renderProjects("all");
    }

    // Spawn nested project detail sub-window
    function showProjectDetails(project) {
        const detailsId = "win-proj-details";
        let win = document.getElementById(detailsId);

        if (!win) {
            win = document.createElement("div");
            win.id = detailsId;
            win.className = "window";
            win.style.cssText = "top: 20%; left: 35%; width: 520px; z-index: 50;";
            win.innerHTML = `
                <div class="window-titlebar">
                    <div class="titlebar-info">
                        <div class="titlebar-icon icon-projects-small"></div>
                        <span class="titlebar-text">PROJ_INFO.TXT</span>
                    </div>
                    <div class="titlebar-controls">
                        <button class="win-btn win-btn-minimize" aria-label="Minimize" style="display:none;"></button>
                        <button class="win-btn win-btn-maximize" aria-label="Maximize" style="display:none;"></button>
                        <button class="win-btn win-btn-close" aria-label="Close"></button>
                    </div>
                </div>
                <div class="window-content font-readable">
                    <div id="details-inner-content"></div>
                </div>
                <div class="window-statusbar">
                    <span class="status-cell">Detail View</span>
                </div>
            `;
            document.getElementById("windows-container").appendChild(win);

            // Add events
            win.querySelector(".win-btn-close").addEventListener("click", () => {
                playSynthSound("close");
                win.classList.remove("active-window");
                state.activeWindows.delete(detailsId);
                updateTaskbar();
            });
            win.addEventListener("mousedown", () => focusWindow(detailsId));
            win.querySelector(".window-titlebar").addEventListener("mousedown", (e) => startDrag(e, win));
        }

        const inner = win.querySelector("#details-inner-content");
        inner.innerHTML = `
            <h2 style="font-family:var(--font-pixel-ui); font-size:0.85rem; color:var(--accent-color); margin-bottom:10px;">${project.title.toUpperCase()}</h2>
            <hr style="border:1px dashed var(--face-dark); margin-bottom:12px;">
            <p style="margin-bottom:10px; line-height:1.6;"><b>Description:</b><br>${project.desc}</p>
            <p style="margin-bottom:12px;"><b>Technologies Used:</b><br><span style="color:#0080ff; font-weight:bold;">${project.tech}</span></p>
            <a href="${project.link}" class="retro-btn" style="display:inline-block; text-decoration:none; text-align:center;">VIEW PROJECT CODE</a>
        `;

        win.classList.remove("minimized");
        win.classList.add("active-window");
        state.activeWindows.add(detailsId);
        focusWindow(detailsId);
        updateTaskbar();
    }

    /* ==========================================
       TERMINAL INTERACTIVE WIZARD FORM
       ========================================== */
    function initTerminalContact() {
        const input = document.getElementById("terminal-input-box");
        const prompt = document.getElementById("terminal-prompt-text");
        const history = document.getElementById("terminal-history-list");
        const form = document.getElementById("terminal-form");

        const steps = [
            { field: "name", label: "ENTER NAME:", placeholder: "Your Name..." },
            { field: "email", label: "ENTER EMAIL:", placeholder: "name@example.com..." },
            { field: "message", label: "ENTER MESSAGE:", placeholder: "Write message here..." },
            { field: "confirm", label: "CONFIRM SEND (Y/N):", placeholder: "Y or N..." }
        ];

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const val = input.value.trim();
            if (!val) return;

            playSynthSound("click");
            input.value = "";

            // Write entry to log history
            const userLine = document.createElement("p");
            userLine.className = "text-yellow";
            userLine.textContent = `> ${prompt.textContent} ${val}`;
            history.appendChild(userLine);

            const curStep = steps[state.contactWizard.step];

            if (curStep.field === "confirm") {
                if (val.toLowerCase() === "y" || val.toLowerCase() === "yes") {
                    const progressLine = document.createElement("p");
                    progressLine.className = "text-cyan";
                    progressLine.textContent = "Transmitting message packet to jawadaliamjad1113@gmail.com...";
                    history.appendChild(progressLine);

                    // Submit to Formspree dynamically
                    fetch("https://formspree.io/f/xanyevwk", { // Replace with actual Formspree endpoint if needed
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            "Accept": "application/json"
                        },
                        body: JSON.stringify({
                            name: state.contactWizard.data.name,
                            email: state.contactWizard.data.email,
                            message: state.contactWizard.data.message
                        })
                    })
                    .then(response => {
                        if (response.ok) {
                            playSynthSound("success");
                            const successLine = document.createElement("p");
                            successLine.className = "text-green";
                            successLine.innerHTML = "SYSTEM SUCCESS: Mail delivered to jawadaliamjad1113@gmail.com!";
                            history.appendChild(successLine);
                        } else {
                            throw new Error("Formspree response not OK");
                        }
                    })
                    .catch(err => {
                        // Fallback to mailto link
                        playSynthSound("error");
                        const errorLine = document.createElement("p");
                        errorLine.className = "text-red";
                        errorLine.innerHTML = "GATEWAY OFFLINE: Opening manual mail client link...";
                        history.appendChild(errorLine);

                        const mailto = `mailto:jawadaliamjad1113@gmail.com?subject=Contact%20from%20Portfolio&body=Name:%20${encodeURIComponent(state.contactWizard.data.name)}%0AEmail:%20${encodeURIComponent(state.contactWizard.data.email)}%0AMessage:%20${encodeURIComponent(state.contactWizard.data.message)}`;
                        
                        const linkLine = document.createElement("p");
                        linkLine.className = "text-yellow";
                        linkLine.innerHTML = `<a href="${mailto}" class="link-highlight" style="color:#ffff00; text-decoration:underline;">&gt;&gt; CLICK HERE TO DISPATCH EMAIL &lt;&lt;</a>`;
                        history.appendChild(linkLine);
                    })
                    .finally(() => {
                        history.scrollTop = history.scrollHeight;
                        // Reset state wizard
                        state.contactWizard.step = 0;
                        prompt.textContent = steps[0].label;
                    });
                } else {
                    const abortLine = document.createElement("p");
                    abortLine.className = "text-red";
                    abortLine.textContent = "ABORTED: Message packet cleared.";
                    history.appendChild(abortLine);

                    state.contactWizard.step = 0;
                    prompt.textContent = steps[0].label;
                }
            } else {
                // Record field
                state.contactWizard.data[curStep.field] = val;
                
                // Next step
                state.contactWizard.step++;
                const nextStep = steps[state.contactWizard.step];
                prompt.textContent = nextStep.label;
            }

            history.scrollTop = history.scrollHeight;
        });

        // Focus input box on clicking inside terminal panel
        document.querySelector(".terminal-panel").addEventListener("click", () => {
            input.focus();
        });
    }

    /* ==========================================
       ASTRO CATCHER PIXEL MINI-GAME
       ========================================== */
    function initRetroGame() {
        const setupGame = (canvasId, startBtnId, overlayId, scoreId, highscoreId, statusLabelId) => {
            const canvas = document.getElementById(canvasId);
            if (!canvas) return;
            const ctx = canvas.getContext("2d");
            const startBtn = document.getElementById(startBtnId);
            const overlay = document.getElementById(overlayId);
            const scoreVal = document.getElementById(scoreId);
            const highscoreVal = document.getElementById(highscoreId);
            const statusLabel = document.getElementById(statusLabelId);

            let gameActive = false;
            let score = 0;
            let highscore = parseInt(localStorage.getItem("astro_highscore") || "0", 10);
            highscoreVal.textContent = highscore;

            let player = { x: canvas.width / 2 - 20, y: canvas.height - 30, w: 40, h: 15, speed: 8 };
            let items = [];
            let gameLoopId = null;
            let keys = {};

            // Controller state maps
            window.addEventListener("keydown", (e) => {
                keys[e.key] = true;
            });
            window.addEventListener("keyup", (e) => {
                keys[e.key] = false;
            });

            // Handle touch or mouse on canvas
            const handleInteract = (clientX) => {
                if (!gameActive) return;
                const rect = canvas.getBoundingClientRect();
                const scaleX = canvas.width / rect.width;
                const relX = (clientX - rect.left) * scaleX;
                player.x = relX - player.w / 2;
                // keep bounds
                player.x = Math.max(0, Math.min(canvas.width - player.w, player.x));
            };

            canvas.addEventListener("mousemove", (e) => handleInteract(e.clientX));
            canvas.addEventListener("touchmove", (e) => {
                if (e.touches[0]) handleInteract(e.touches[0].clientX);
            }, { passive: true });

            // Start Game Trigger
            startBtn.addEventListener("click", () => {
                playSynthSound("click");
                startGame();
            });

            function startGame() {
                score = 0;
                scoreVal.textContent = score;
                items = [];
                gameActive = true;
                overlay.style.display = "none";
                if (statusLabel) statusLabel.textContent = "Catching Stars...";
                
                if (gameLoopId) cancelAnimationFrame(gameLoopId);
                update();
            }

            function spawnItem() {
                if (Math.random() < 0.04) {
                    const type = Math.random() < 0.75 ? "star" : "bug";
                    items.push({
                        x: Math.random() * (canvas.width - 16),
                        y: 0,
                        size: 10,
                        speed: 2 + Math.random() * 3 + (score * 0.1),
                        type: type
                    });
                }
            }

            function update() {
                if (!gameActive) return;

                // Move Player with arrow keys
                if (keys["ArrowLeft"] || keys["a"]) {
                    player.x -= player.speed;
                }
                if (keys["ArrowRight"] || keys["d"]) {
                    player.x += player.speed;
                }

                // Check screen bounds
                player.x = Math.max(0, Math.min(canvas.width - player.w, player.x));

                spawnItem();

                // Move Items
                for (let i = items.length - 1; i >= 0; i--) {
                    const item = items[i];
                    item.y += item.speed;

                    // Check Collision with player paddle
                    if (item.y + item.size >= player.y && 
                        item.x + item.size >= player.x && 
                        item.x <= player.x + player.w) {
                        
                        if (item.type === "star") {
                            score += 10;
                            scoreVal.textContent = score;
                            playSynthSound("click");
                        } else {
                            // Bug collision - game over
                            gameOver();
                            return;
                        }
                        items.splice(i, 1);
                        continue;
                    }

                    // Bottom boundary checks
                    if (item.y > canvas.height) {
                        items.splice(i, 1);
                    }
                }

                render();
                gameLoopId = requestAnimationFrame(update);
            }

            function gameOver() {
                gameActive = false;
                playSynthSound("error");
                overlay.style.display = "flex";
                overlay.querySelector("h3").textContent = "GAME OVER";
                overlay.querySelector("button").textContent = "TRY AGAIN";
                
                if (statusLabel) statusLabel.textContent = "System Crash! Game Over.";

                if (score > highscore) {
                    highscore = score;
                    localStorage.setItem("astro_highscore", highscore);
                    highscoreVal.textContent = highscore;
                }
            }

            function render() {
                // Clear Canvas
                ctx.fillStyle = "#000000";
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                // Draw Player Paddle
                ctx.fillStyle = "#00f0ff";
                ctx.fillRect(player.x, player.y, player.w, player.h);
                // Bevel styling
                ctx.fillStyle = "#ffffff";
                ctx.fillRect(player.x + 2, player.y + 2, player.w - 4, 3);

                // Draw falling items
                items.forEach(item => {
                    ctx.fillStyle = item.type === "star" ? "#ffff00" : "#ff007f";
                    
                    if (item.type === "star") {
                        // Drawing star shape
                        ctx.beginPath();
                        ctx.arc(item.x + 5, item.y + 5, 5, 0, Math.PI * 2);
                        ctx.fill();
                    } else {
                        // Draw Bug spike shape
                        ctx.fillRect(item.x, item.y, 8, 8);
                        ctx.fillRect(item.x - 2, item.y + 2, 12, 4);
                    }
                });
            }

            // Initial render
            render();
            // Attach public trigger for virtual GameBoy shell button mapping
            canvas.movePlayer = (dir) => {
                if (dir === "left") player.x = Math.max(0, player.x - 15);
                if (dir === "right") player.x = Math.min(canvas.width - player.w, player.x + 15);
            };
            canvas.triggerStart = () => startGame();
        };

        // Initialize both canvases (Desktop & Mobile Handheld)
        setupGame("game-canvas", "start-game-btn", "game-start-overlay", "game-score", "game-highscore", "game-status-label");
        setupGame("hh-game-canvas", "hh-start-game-btn", "hh-game-overlay", "game-score", "game-highscore", null);
    }

    /* ==========================================
       MOBILE CONSOLE GAMEBOY LOGIC
       ========================================== */
    function initHandheldControls() {
        const screens = document.getElementById("handheld-screen-content");
        const navItems = document.querySelectorAll(".handheld-nav-item");
        let activeIndex = 0;

        // Sync highlighted items
        function updateHandheldMenu() {
            navItems.forEach((item, idx) => {
                const arrow = item.querySelector(".selector-arrow");
                if (idx === activeIndex) {
                    item.classList.add("selected");
                    arrow.innerHTML = "&gt;";
                } else {
                    item.classList.remove("selected");
                    arrow.innerHTML = "&nbsp;";
                }
            });
        }

        // Render projects inside mobile console screen listing
        function populateMobileProjects() {
            const list = document.getElementById("hh-projects-list");
            list.innerHTML = "";
            state.projects.forEach(p => {
                const div = document.createElement("div");
                div.style.cssText = "margin-bottom:8px; border-bottom:1px dashed #0f380f; padding-bottom:4px;";
                div.innerHTML = `
                    <div style="font-weight:bold;">${p.title}</div>
                    <div style="font-size:0.8rem;">${p.desc}</div>
                `;
                list.appendChild(div);
            });
        }
        populateMobileProjects();

        // 1. D-PAD Navigation Click Mappings
        document.getElementById("btn-dpad-down").addEventListener("click", () => {
            playSynthSound("click");
            activeIndex = (activeIndex + 1) % navItems.length;
            updateHandheldMenu();
        });

        document.getElementById("btn-dpad-up").addEventListener("click", () => {
            playSynthSound("click");
            activeIndex = (activeIndex - 1 + navItems.length) % navItems.length;
            updateHandheldMenu();
        });

        // Left/Right buttons move player spaceship in mini-game if active
        document.getElementById("btn-dpad-left").addEventListener("click", () => {
            const canvas = document.getElementById("hh-game-canvas");
            if (canvas && canvas.movePlayer) {
                playSynthSound("click");
                canvas.movePlayer("left");
            }
        });

        document.getElementById("btn-dpad-right").addEventListener("click", () => {
            const canvas = document.getElementById("hh-game-canvas");
            if (canvas && canvas.movePlayer) {
                playSynthSound("click");
                canvas.movePlayer("right");
            }
        });

        // 2. Action buttons (A and B)
        // A Button selects / opens view
        document.getElementById("btn-a-action").addEventListener("click", () => {
            const activeNav = navItems[activeIndex];
            const targetViewId = activeNav.getAttribute("data-view");
            const targetView = document.getElementById(targetViewId);

            if (targetView) {
                playSynthSound("open");
                // Hide all views, activate target
                document.querySelectorAll(".handheld-view").forEach(v => v.classList.remove("active"));
                targetView.classList.add("active");
            }
        });

        // B Button closes active view / goes back to menu
        const closeHandheldView = () => {
            playSynthSound("close");
            document.querySelectorAll(".handheld-view").forEach(v => v.classList.remove("active"));
            document.getElementById("handheld-menu").classList.add("active");
        };

        document.getElementById("btn-b-action").addEventListener("click", closeHandheldView);
        document.querySelectorAll(".hh-close-btn").forEach(btn => {
            btn.addEventListener("click", closeHandheldView);
        });

        // 3. SELECT Button triggers Theme Swappings
        document.getElementById("btn-select-action").addEventListener("click", () => {
            const themes = ["win95", "neon", "matrix", "gameboy"];
            const nextIdx = (themes.indexOf(state.theme) + 1) % themes.length;
            changeTheme(themes[nextIdx]);
        });

        // 4. START Button runs game trigger
        document.getElementById("btn-start-action").addEventListener("click", () => {
            const gameCanvas = document.getElementById("hh-game-canvas");
            if (gameCanvas && gameCanvas.triggerStart) {
                gameCanvas.triggerStart();
            }
        });
    }
});
