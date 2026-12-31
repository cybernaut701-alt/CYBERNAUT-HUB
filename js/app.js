

document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // CYBERNAUT HUB - ELEMENTS
    // =================================

    const dashboard = document.getElementById("dashboard");
    const menuToggle = document.getElementById("menuToggle");
    const sidebarOverlay = document.getElementById("sidebarOverlay");

    const sidebarLinks = document.querySelectorAll(".sidebar nav a");
    const pageViews = document.querySelectorAll(".page-view");

    // =================================
    // SIDEBAR CONTROL
    // =================================

    function closeSidebar() {
        if (dashboard) {
            dashboard.classList.remove("sidebar-open");
        }
    }

    if (menuToggle && dashboard) {
        menuToggle.addEventListener("click", function () {
            dashboard.classList.toggle("sidebar-open");
        });
    }

    if (sidebarOverlay) {
        sidebarOverlay.addEventListener("click", closeSidebar);
    }

    // =================================
    // PAGE NAVIGATION
    // =================================

    const pageMap = {
        "#home": "dashboardPage",
        "#profile": "profilePage",
        "#projects": "projectsPage",
        "#programming": "programmingPage",
        "#learning": "learningPage"
    };

    sidebarLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

      
const target = this.getAttribute("href");

if (target === "#connect") {
    event.preventDefault();
    closeSidebar();

    const connectSection = document.getElementById("connect");

    if (connectSection) {
        connectSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    return;
}

const pageId = pageMap[target];

if (!pageId) return;


            const selectedPage = document.getElementById(pageId);

            if (!selectedPage) {
                console.warn("Page not found:", pageId);
                return;
            }

            event.preventDefault();

            pageViews.forEach(function (page) {
                page.classList.remove("active");
            });

            selectedPage.classList.add("active");

            closeSidebar();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    });

    // =================================
    // LIVE TANZANIA CLOCK
    // =================================

    function updateDateTime() {

        const now = new Date();

        const clock = document.getElementById("liveClock");
        const date = document.getElementById("liveDate");

        if (clock) {
            clock.textContent = now.toLocaleTimeString("en-GB", {
                timeZone: "Africa/Dar_es_Salaam",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false
            });
        }

        if (date) {
            // UPDATE SYSTEM OVERVIEW LIVE CLOCK
const overviewCards = document.querySelectorAll(".overview-card");

overviewCards.forEach(function(card) {

    const label = card.querySelector("p");
    const clockDisplay = card.querySelector("h2");

    if (
        label &&
        clockDisplay &&
        label.textContent.trim().toUpperCase() === "LOCAL TIME"
    ) {
        clockDisplay.textContent = now.toLocaleTimeString("en-GB", {
            timeZone: "Africa/Dar_es_Salaam",
            hour12: false
        });
    }

});
            date.textContent = now.toLocaleDateString("en-GB", {
                timeZone: "Africa/Dar_es_Salaam",
                day: "2-digit",
                month: "short",
                year: "numeric"
            });
        }
    }

    updateDateTime();
    setInterval(updateDateTime, 1000);

    // =================================
    // NOTIFICATION SYSTEM
    // =================================

    const notificationButton = document.querySelector(".notification-button");
    const notificationPanel = document.getElementById("notificationPanel");
    const markReadButton = document.getElementById("markRead");
    const notificationCount = document.querySelector(".notification-count");

    if (notificationButton && notificationPanel) {

        notificationButton.addEventListener("click", function (event) {
            event.stopPropagation();
            notificationPanel.classList.toggle("active");
        });

        notificationPanel.addEventListener("click", function (event) {
            event.stopPropagation();
        });

        document.addEventListener("click", function () {
            notificationPanel.classList.remove("active");
        });

    }

    if (markReadButton) {

        markReadButton.addEventListener("click", function () {

            document.querySelectorAll(".notification-dot").forEach(function (dot) {
                dot.style.display = "none";
            });

            if (notificationCount) {
                notificationCount.textContent = "00";
            }

            markReadButton.textContent = "ALL CAUGHT UP";

        });

    }

    // =================================
    // SYSTEM STATUS
    // =================================

    console.log("CYBERNAUT HUB ONLINE");
    console.log("LIVE CLOCK ACTIVE");
    console.log("PAGE NAVIGATION ACTIVE");
    console.log("NOTIFICATION SYSTEM ACTIVE");

});


/* ===== CYBERNAUT CAMERA + SCREEN LIVE ===== */

document.addEventListener("DOMContentLoaded", function () {

    const startCameraBtn =
        document.getElementById("startCameraLive");

    const stopCameraBtn =
        document.getElementById("stopCameraLive");

    const startScreenBtn =
        document.getElementById("startScreenShare");

    const stopScreenBtn =
        document.getElementById("stopScreenShare");

    const preview =
        document.getElementById("screenPreview");

    const placeholder =
        document.getElementById("screenPlaceholder");

    const status =
        document.getElementById("broadcastStatus");

    if (!startCameraBtn || !startScreenBtn || !preview) {
        return;
    }

    let room = null;
    let cameraTracks = [];
    let screenTracks = [];
    let hostCode = null;

    function updateStatus() {
        if (cameraTracks.length && screenTracks.length) {
            status.textContent = "● CAMERA + SCREEN LIVE";
            status.style.color = "#00ffb3";
        } else if (cameraTracks.length) {
            status.textContent = "● CAMERA LIVE";
            status.style.color = "#00ffb3";
        } else if (screenTracks.length) {
            status.textContent = "● SCREEN LIVE";
            status.style.color = "#00ffb3";
        } else {
            status.textContent = "● OFFLINE";
            status.style.color = "#ff6262";
        }
    }

    function showPreview(track) {
        if (!track || track.kind !== "video") return;

        preview.srcObject = new MediaStream([
            track.mediaStreamTrack
        ]);

        preview.style.display = "block";

        if (placeholder) {
            placeholder.style.display = "none";
        }

        preview.play().catch(console.warn);
    }

    async function connectHost() {

        if (room) return;

        const LK = window.LivekitClient;
        const client = window.cybernautSupabase;

        if (!LK || !client) {
            throw new Error(
                "LiveKit or Supabase SDK is unavailable."
            );
        }

        if (!hostCode) {
            hostCode = prompt("Enter your CYBERNAUT host code:");
        }

        if (!hostCode) {
            throw new Error("Host access cancelled.");
        }
                const { data, error } =
    await client.functions.invoke("livekit-token", {
        body: {
            username: "_cybernaut",
            role: "host",
            hostCode: hostCode
        }
    });

console.log("LIVEKIT RESPONSE:", data);
console.log("LIVEKIT ERROR:", error);
                

        if (error || !data || !data.token) {
            throw new Error(
                data?.debug ||
                data?.error ||
                error?.message ||
                "Unable to create host token."
            );
        }

        room = new LK.Room();

        await room.connect(data.serverUrl, data.token);
    }

    async function stopTracks(tracks) {

        for (const track of tracks) {
            try {
                if (room) {
                    await room.localParticipant
                        .unpublishTrack(track);
                }

                track.stop();
            } catch (error) {
                console.warn(error);
            }
        }
    }

    async function closeRoomIfEmpty() {

        if (!cameraTracks.length && !screenTracks.length) {

            if (room) {
                await room.disconnect();
                room = null;
            }

            hostCode = null;

            preview.srcObject = null;
            preview.style.display = "none";

            if (placeholder) {
                placeholder.style.display = "block";
            }
        }

        updateStatus();
    }

    // CAMERA LIVE
    startCameraBtn.addEventListener("click", async function () {

        try {
            startCameraBtn.disabled = true;

            await connectHost();

            const LK = window.LivekitClient;

            cameraTracks = await LK.createLocalTracks({
                audio: true,
                video: {
                    facingMode: "user"
                }
            });

            for (const track of cameraTracks) {
                await room.localParticipant.publishTrack(track);

                if (track.kind === "video") {
                    showPreview(track);
                }
            }

            stopCameraBtn.disabled = false;
            updateStatus();

        } catch (error) {
            console.error("Camera LIVE error:", error);
            alert("CAMERA ERROR: " + error.message);

            await stopTracks(cameraTracks);
            cameraTracks = [];

            await closeRoomIfEmpty();

        } finally {
            startCameraBtn.disabled = false;
        }
    });

    // STOP CAMERA
    stopCameraBtn.addEventListener("click", async function () {

        stopCameraBtn.disabled = true;

        await stopTracks(cameraTracks);
        cameraTracks = [];

        if (screenTracks.length) {
            const screenVideo = screenTracks.find(
                track => track.kind === "video"
            );

            if (screenVideo) showPreview(screenVideo);
        }

        await closeRoomIfEmpty();
        stopCameraBtn.disabled = true;
    });

    // SCREEN SHARE
    startScreenBtn.addEventListener("click", async function () {

        try {
            startScreenBtn.disabled = true;

            await connectHost();

            const LK = window.LivekitClient;

            screenTracks =
                await LK.createLocalScreenTracks({
                    audio: false
                });

            for (const track of screenTracks) {
                await room.localParticipant.publishTrack(track);

                if (track.kind === "video") {
                    showPreview(track);

                    track.mediaStreamTrack.addEventListener(
                        "ended",
                        stopScreenShare
                    );
                }
            }

            stopScreenBtn.disabled = false;
            updateStatus();

        } catch (error) {
            console.error("Screen Share error:", error);

            alert(
                "SCREEN SHARE ERROR: " +
                error.message
            );

            await stopTracks(screenTracks);
            screenTracks = [];

            await closeRoomIfEmpty();

        } finally {
            startScreenBtn.disabled = false;
        }
    });

    // STOP SCREEN SHARE
    async function stopScreenShare() {

        stopScreenBtn.disabled = true;

        await stopTracks(screenTracks);
        screenTracks = [];

        if (cameraTracks.length) {
            const cameraVideo = cameraTracks.find(
                track => track.kind === "video"
            );

            if (cameraVideo) showPreview(cameraVideo);
        }

        await closeRoomIfEmpty();
        stopScreenBtn.disabled = true;
    }

    stopScreenBtn.addEventListener(
        "click",
        stopScreenShare
    );

    updateStatus();

});



/* ===== CYBERNAUT LIVE CHAT SYSTEM ===== */

document.addEventListener("DOMContentLoaded", function () {

    const SUPABASE_URL = "https://oskkwxxojabbqadsczbd.supabase.co";

    // Weka Publishable key yako hapa.
    // Usitumie Secret key au service_role key.
    const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_NjAncjp1HoV7ITjyjnIOIA_zsg0_hSx";

   const client = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

window.cybernautSupabase = client;

    const chatForm = document.getElementById("liveChatForm");
    const usernameInput = document.getElementById("chatUsernameInput");
    const messageInput = document.getElementById("chatMessageInput");
    const messagesBox = document.getElementById("chatMessages");
    const chatStatus = document.getElementById("chatStatus");

    if (!chatForm || !usernameInput || !messageInput || !messagesBox) return;

    function displayMessage(item) {
        if (messagesBox.querySelector('[data-message-id="' + item.id + '"]')) return;

        const wrapper = document.createElement("div");
        wrapper.classList.add("chat-message-bubble");
        wrapper.dataset.messageId = item.id;
        wrapper.style.padding = "10px";
        wrapper.style.marginBottom = "10px";
        wrapper.style.background = "#10231d";
        wrapper.style.borderRadius = "8px";
        wrapper.style.overflowWrap = "anywhere";

        const name = document.createElement("strong");
        name.textContent = item.username + ": ";
        name.style.color = "#00ffb3";

        const message = document.createElement("span");
        message.textContent = item.message;
        message.style.color = "#d5e5df";

        wrapper.appendChild(name);
        wrapper.appendChild(message);
        messagesBox.appendChild(wrapper);
        messagesBox.scrollTop = messagesBox.scrollHeight;
    }

    async function loadMessages() {
        const { data, error } = await client
            .from("live_messages")
            .select("id, username, message, created_at")
            .order("created_at", { ascending: true })
            .limit(100);

        if (error) {
            console.error("Chat loading error:", error.message);
            chatStatus.textContent = "● CHAT ERROR";
            return;
        }

        messagesBox.innerHTML = "";
        data.forEach(displayMessage);
    }

    chatForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const username = usernameInput.value.trim();
        const message = messageInput.value.trim();

        if (!username || !message) return;

        if (username.length > 30 || message.length > 300) {
            alert("Username or message is too long.");
            return;
        }

        const sendButton = chatForm.querySelector("button[type='submit']");
        sendButton.disabled = true;

        const { error } = await client
            .from("live_messages")
            .insert([{ username, message }]);

        sendButton.disabled = false;

        if (error) {
            console.error("Message sending error:", error.message);
            alert("Message was not sent. Please try again.");
            return;
        }

        messageInput.value = "";
    });

    loadMessages();

    client
        .channel("cybernaut-live-chat")
        .on(
            "postgres_changes",
            {
                event: "INSERT",
                schema: "public",
                table: "live_messages"
            },
            function (payload) {
                displayMessage(payload.new);
            }
        )
        .subscribe(function (status) {
            if (status === "SUBSCRIBED") {
                chatStatus.textContent = "● CHAT ONLINE";
                chatStatus.style.color = "#00ffb3";
            } else if (status === "CHANNEL_ERROR") {
                chatStatus.textContent = "● CONNECTION ERROR";
            }
        });

});

/* ===== END CYBERNAUT LIVE CHAT SYSTEM ===== */

/* ===== CYBERNAUT LIVE HEART REACTIONS ===== */

document.addEventListener("DOMContentLoaded", function () {

    const heartButton = document.getElementById("sendHeartReaction");
    const reactionsBox = document.getElementById("floatingReactions");

    if (!heartButton || !reactionsBox) return;

    heartButton.addEventListener("click", function () {

        const heart = document.createElement("span");

        heart.className = "floating-heart";
        heart.textContent = "❤️";

        reactionsBox.appendChild(heart);

        setTimeout(function () {
            heart.remove();
        }, 2600);

    });

});

/* ===== END LIVE HEART REACTIONS ===== */

/* ===== CYBERNAUT LIVE EMOJI REACTIONS ===== */

document.addEventListener("DOMContentLoaded", function () {

    const reactionButtons = document.querySelectorAll(".reaction-btn");
    const reactionsBox = document.getElementById("floatingReactions");

    if (!reactionButtons.length || !reactionsBox) return;

    reactionButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const emoji = document.createElement("span");

            emoji.className = "floating-heart";
            emoji.textContent = button.dataset.emoji;

            // Random horizontal position
            emoji.style.right = (15 + Math.random() * 65) + "%";

            reactionsBox.appendChild(emoji);

            setTimeout(function () {
                emoji.remove();
            }, 2600);

        });

    });

});

/* ===== END LIVE EMOJI REACTIONS ===== */

/* =================================
   CYBERNAUT LIVE REALTIME REACTIONS
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const reactionButtons = document.querySelectorAll(".reaction-btn");
    const reactionsBox = document.getElementById("floatingReactions");

    if (!reactionButtons.length || !reactionsBox) return;

    const allowedEmojis = ["❤️", "😂", "👍", "🤔", "🔥"];

    function showLiveReaction(emoji) {
        if (!allowedEmojis.includes(emoji)) return;

        const item = document.createElement("span");
        item.className = "floating-heart";
        item.textContent = emoji;
        item.style.right = (10 + Math.random() * 65) + "%";

        reactionsBox.appendChild(item);

        setTimeout(() => item.remove(), 3300);
    }

    reactionButtons.forEach(button => {
        button.addEventListener("click", async function () {

            const emoji = button.dataset.emoji;

            showLiveReaction(emoji);

            const usernameInput = document.getElementById("chatUsernameInput");
            const username = usernameInput?.value.trim() || "_cybernaut";

            const { error } = await client
                .from("live_reactions")
                .insert({
                    username: username,
                    emoji: emoji
                });

            if (error) {
                console.error("Reaction error:", error.message);
            }
        });
    });

    client
        .channel("cybernaut-live-reactions")
        .on(
            "postgres_changes",
            {
                event: "INSERT",
                schema: "public",
                table: "live_reactions"
            },
            payload => {
                showLiveReaction(payload.new.emoji);
            }
        )
        .subscribe();

});


/* ===== CYBERNAUT LIVE VIEWER ===== */

document.addEventListener("DOMContentLoaded", function () {

    const viewerVideo =
        document.getElementById("viewerVideo");

    if (!viewerVideo) return;

    let viewerRoom = null;
    const audioElements = [];

    async function joinLiveBroadcast() {

        try {
            const client = window.cybernautSupabase;
            const LK = window.LivekitClient;

            if (!client || !LK) {
                throw new Error(
                    "LiveKit or Supabase SDK unavailable."
                );
            }

            const username =
                "viewer_" +
                Math.random().toString(36).slice(2, 8);

            const { data, error } =
                await client.functions.invoke(
                    "livekit-token",
                    {
                        body: {
                            username: username,
                            role: "viewer"
                        }
                    }
                );

            if (error || !data || !data.token) {
                throw new Error(
                    data?.debug ||
                    data?.error ||
                    error?.message ||
                    "Unable to join live."
                );
            }

            viewerRoom = new LK.Room();

            viewerRoom.on(
                LK.RoomEvent.TrackSubscribed,
                function (track, publication, participant) {

                    if (track.kind === "video") {

                        track.attach(viewerVideo);

                        viewerVideo.autoplay = true;
                        viewerVideo.playsInline = true;
                        viewerVideo.style.display = "block";

                        viewerVideo.play().catch(console.warn);
                    }

                    if (track.kind === "audio") {

                        const audio = document.createElement("audio");

                        audio.autoplay = true;
                        audio.playsInline = true;

                        document.body.appendChild(audio);

                        track.attach(audio);

                        audioElements.push(audio);

                        audio.play().catch(console.warn);
                    }

                    console.log(
                        "LIVE TRACK RECEIVED:",
                        track.kind
                    );
                }
            );

            viewerRoom.on(
                LK.RoomEvent.TrackUnsubscribed,
                function (track) {
                    track.detach();
                }
            );

            viewerRoom.on(
                LK.RoomEvent.Disconnected,
                function () {

                    viewerVideo.srcObject = null;
                    viewerVideo.style.display = "none";

                    audioElements.forEach(audio => {
                        audio.remove();
                    });

                    audioElements.length = 0;
                }
            );

            await viewerRoom.connect(
                data.serverUrl,
                data.token
            );

            console.log("CYBERNAUT LIVE VIEWER CONNECTED");

        } catch (error) {

            console.error(
                "Viewer connection error:",
                error
            );

            console.log(
                "LIVE VIEWER ERROR:",
                error.message
            );
        }
    }

    joinLiveBroadcast();

});


/* =========================================================
   CYBERNAUT HUB — NEW YEAR 2027
   Separate, lightweight module. Does not replace existing app logic.
   Tanzania midnight: 2027-01-01 00:00 (UTC+3).
   ========================================================= */
(() => {
    "use strict";
    const TARGET = Date.parse("2026-12-31T21:00:00Z");
    const now = () => Date.now();
    const pad = n => String(n).padStart(2, "0");

    function timeLeft() {
        const ms = Math.max(0, TARGET - now());
        const total = Math.floor(ms / 1000);
        return {
            days: Math.floor(total / 86400),
            hours: Math.floor((total % 86400) / 3600),
            minutes: Math.floor((total % 3600) / 60),
            seconds: total % 60
        };
    }

    function ensureHomeCountdown() {
        const hero = document.querySelector(".cyber-hero");
        if (!hero || document.querySelector(".ny-home-countdown")) return;
        const el = document.createElement("div");
        el.className = "ny-home-countdown";
        el.innerHTML = '<span aria-hidden="true">✦</span><span>NEW YEAR 2027 IN</span> <strong>--:--:--</strong>';
        const target = hero.querySelector("h1, .hero-title") || hero;
        target.insertAdjacentElement("afterend", el);
        const update = () => {
            if (now() >= TARGET) {
                el.innerHTML = '<span aria-hidden="true">✦</span><span>WELCOME TO 2027</span>';
                return;
            }
            const t = timeLeft();
            el.querySelector("strong").textContent =
                (t.days ? t.days + "d " : "") + pad(t.hours) + ":" + pad(t.minutes) + ":" + pad(t.seconds);
        };
        update();
        setInterval(update, 1000);
    }

    function fireworks(canvas, duration = 18000) {
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        let w = 0, h = 0, running = true, lastLaunch = 0;
        const particles = [];
        const colors = ["#f5c451", "#fff1b8", "#46e6a0", "#ffffff", "#72c8ff"];
        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            w = canvas.clientWidth; h = canvas.clientHeight;
            canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();
        window.addEventListener("resize", resize, { passive: true });
        const launch = () => {
            const x = w * (.12 + Math.random() * .76);
            const y = h * (.12 + Math.random() * .45);
            const color = colors[Math.floor(Math.random() * colors.length)];
            const count = 34;
            for (let i = 0; i < count; i++) {
                const a = Math.PI * 2 * i / count;
                const speed = 1.1 + Math.random() * 3.1;
                particles.push({ x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed,
                    life: 45 + Math.random() * 28, max: 73, color });
            }
        };
        const start = performance.now();
        const frame = t => {
            if (!running) return;
            ctx.clearRect(0, 0, w, h);
            if (t - lastLaunch > 550) { launch(); lastLaunch = t; }
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.x += p.vx; p.y += p.vy; p.vy += .025; p.vx *= .992; p.life--;
                ctx.globalAlpha = Math.max(0, p.life / p.max);
                ctx.fillStyle = p.color;
                ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, Math.PI * 2); ctx.fill();
                if (p.life <= 0) particles.splice(i, 1);
            }
            ctx.globalAlpha = 1;
            if (t - start < duration) requestAnimationFrame(frame);
            else {
                running = false;
                ctx.clearRect(0, 0, w, h);
                window.removeEventListener("resize", resize);
            }
        };
        requestAnimationFrame(frame);
    }

    function showCelebration() {
        if (document.querySelector(".ny-celebration-overlay")) return;
        document.body.classList.add("ny2027-theme");
        const overlay = document.createElement("section");
        overlay.className = "ny-celebration-overlay";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.setAttribute("aria-label", "Happy New Year 2027");
        overlay.innerHTML = `
            <canvas aria-hidden="true"></canvas>
            <div class="ny-celebration-content">
                <div class="ny-celebration-kicker">CYBERNAUT HUB PRESENTS</div>
                <h2>HAPPY NEW<br>YEAR 2027</h2>
                <p>New year. New ideas. New digital frontiers.</p>
                <button class="ny-celebration-close" type="button">ENTER CYBERNAUT HUB</button>
            </div>`;
        document.body.appendChild(overlay);
        overlay.querySelector("button").addEventListener("click", () => overlay.remove());
        fireworks(overlay.querySelector("canvas"));
    }

    function init() {
        const isNewYearPage = /(^|\/)newyear\.html$/i.test(location.pathname);
        if (now() >= TARGET) document.body.classList.add("ny2027-theme");
        if (!isNewYearPage) ensureHomeCountdown();
        if (now() >= TARGET) {
            // Homepage celebration appears once per page load, including later visits.
            showCelebration();
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
        init();
    }
})();
