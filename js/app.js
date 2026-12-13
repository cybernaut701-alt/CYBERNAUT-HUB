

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


/* ===== CYBERNAUT LIVEKIT SCREEN BROADCAST ===== */

document.addEventListener("DOMContentLoaded", function () {

    const startBtn = document.getElementById("startScreenShare");
    const stopBtn = document.getElementById("stopScreenShare");
    const screenPreview = document.getElementById("screenPreview");
    const placeholder = document.getElementById("screenPlaceholder");
    const status = document.getElementById("broadcastStatus");

    if (!startBtn || !stopBtn || !screenPreview) return;

    let room = null;
    let screenTracks = [];

    startBtn.addEventListener("click", async function () {

        try {
            const hostCode = prompt("Enter your CYBERNAUT host code:");

            if (!hostCode) return;

            const client = window.cybernautSupabase;

            if (!client || !window.LivekitClient) {
                alert("LiveKit or Supabase is not ready.");
                return;
            }

            startBtn.disabled = true;
            status.textContent = "CONNECTING...";

            const { data, error } = await client.functions.invoke(
                "livekit-token",
                {
                    body: {
                        username: "_cybernaut",
                        role: "host",
                        hostCode: hostCode
                    }
                }
            );

              if (error || !data || !data.token) {
    console.error("SUPABASE TOKEN ERROR:", error, data);
    throw new Error(
        error?.message || data?.error || "Token was not returned"
    );
}

            room = new window.LivekitClient.Room();

            await room.connect(data.serverUrl, data.token);

            screenTracks =
                await window.LivekitClient.createLocalScreenTracks({
                    audio: false
                });

            for (const track of screenTracks) {
                await room.localParticipant.publishTrack(track);
            }

            const videoTrack = screenTracks.find(
                track => track.kind === "video"
            );

            if (videoTrack) {
                screenPreview.srcObject = new MediaStream([
                    videoTrack.mediaStreamTrack
                ]);
                screenPreview.style.display = "block";
                if (placeholder) placeholder.style.display = "none";

                videoTrack.mediaStreamTrack.addEventListener(
                    "ended",
                    stopBroadcast
                );
            }

            status.textContent = "● LIVE BROADCAST";
            status.style.color = "#00ffb3";
            stopBtn.disabled = false;

        } catch (error) {
            console.error("Broadcast error:", error);
alert("ERROR: " + error.message);
            await stopBroadcast();
        }
    });

    async function stopBroadcast() {

        screenTracks.forEach(track => track.stop());
        screenTracks = [];

        if (room) {
            await room.disconnect();
            room = null;
        }

        screenPreview.srcObject = null;
        screenPreview.style.display = "none";

        if (placeholder) placeholder.style.display = "block";

        status.textContent = "● OFFLINE";
        status.style.color = "#ff6262";

        startBtn.disabled = false;
        stopBtn.disabled = true;
    }

    stopBtn.addEventListener("click", stopBroadcast);

});



/* ===== CYBERNAUT LIVE CHAT SYSTEM ===== */

document.addEventListener("DOMContentLoaded", function () {

    const SUPABASE_URL = "https://oskkwxxojabbqadsczbd.supabase.co";

    // Weka Publishable key yako hapa.
    // Usitumie Secret key au service_role key.
    const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_NjAncjp1HoV7ITjyjnIOIA_zsg0_hSx";

   window.cybernautSupabase = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY
    );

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

    const viewerVideo = document.getElementById("viewerVideo");

    if (!viewerVideo) return;

    async function joinLiveBroadcast() {

        try {
            const client = window.cybernautSupabase;
            const LK = window.LivekitClient;

            if (!client || !LK) {
                throw new Error("LiveKit or Supabase SDK unavailable");
            }

            const username = "viewer_" +
                Math.random().toString(36).slice(2, 8);

            const { data, error } = await client.functions.invoke(
                "livekit-token",
                {
                    body: {
                        username: username,
                        role: "viewer"
                    }
                }
            );

            if (error || !data || !data.token) {
                throw new Error("Unable to join live broadcast");
            }

            const room = new LK.Room();

            await room.connect(data.serverUrl, data.token);

            room.on(LK.RoomEvent.TrackSubscribed,
                function (track) {

                    if (track.kind === "video") {
                        viewerVideo.srcObject =
                            new MediaStream([
                                track.mediaStreamTrack
                            ]);

                        viewerVideo.style.display = "block";
                        viewerVideo.play().catch(console.warn);
                    }
                }
            );

            room.on(LK.RoomEvent.Disconnected, function () {
                viewerVideo.srcObject = null;
            });

        } catch (error) {
            console.error("Viewer connection error:", error);
        }
    }

    joinLiveBroadcast();

});
