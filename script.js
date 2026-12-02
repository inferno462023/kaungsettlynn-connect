const profiles = {
    facebook: {
        pill: '<i class="fa-brands fa-facebook"></i> Facebook',
        tag: "Personal Profile",
        badge: '<i class="fa-brands fa-facebook" style="color:#1877F2"></i>',
        banner: "linear-gradient(135deg, #1877F2, #38bdf8)",
        btnBg: "#1877F2",
        btnLabel: "Open Facebook Profile",
        name: "Kaung Sett Lynn",
        handle: "fb.com/kaungsettlynn4623",
        shortId: "Kaung Sett Lynn",
        status: "Active Now",
        bio: "Mobile Software Technician & Developer. Connect with me directly on Facebook for updates and inquiries.",
        url: "https://www.facebook.com/kaungsettlynn4623",
        copyValue: "https://www.facebook.com/kaungsettlynn4623",
        qrValue: "https://www.facebook.com/kaungsettlynn4623",
        qrCaption: "Facebook • kaungsettlynn4623"
    },
    tiktok: {
        pill: '<i class="fa-brands fa-tiktok"></i> TikTok',
        tag: "Short Clips",
        badge: '<i class="fa-brands fa-tiktok" style="color:#0f172a"></i>',
        banner: "linear-gradient(135deg, #0f172a, #ec4899)",
        btnBg: "#0f172a",
        btnLabel: "Open TikTok Profile",
        name: "Super INFERNO",
        handle: "@inferno_exit",
        shortId: "@inferno_exit",
        status: "Creator",
        bio: "Gaming highlights, mobile software tips, and short vertical videos. Follow for daily clips!",
        url: "https://www.tiktok.com/@inferno_exit",
        copyValue: "@inferno_exit",
        qrValue: "https://www.tiktok.com/@inferno_exit",
        qrCaption: "TikTok • @inferno_exit"
    },
    viber: {
        pill: '<i class="fa-brands fa-viber"></i> Viber',
        tag: "Viber Official QR",
        badge: '<i class="fa-brands fa-viber" style="color:#7360F2"></i>',
        banner: "linear-gradient(135deg, #7360F2, #a78bfa)",
        btnBg: "#7360F2",
        btnLabel: "Message on Viber",
        name: "Kaung Sett Lynn",
        handle: "+95 9427043462",
        shortId: "+95 9427043462",
        status: "Direct Chat",
        bio: "Scan my official Viber QR code to add my phone number directly on Viber, or copy my number.",
        url: "viber://chat?number=%2B959427043462",
        copyValue: "+959427043462",
        qrValue: "+959427043462",
        qrImage: "viber.jpg",
        qrCaption: "Viber • Scan Official QR"
    },
    telegram: {
        pill: '<i class="fa-brands fa-telegram"></i> Telegram',
        tag: "Fast Messenger",
        badge: '<i class="fa-brands fa-telegram" style="color:#26A5E4"></i>',
        banner: "linear-gradient(135deg, #26A5E4, #38bdf8)",
        btnBg: "#26A5E4",
        btnLabel: "Open Telegram Chat",
        name: "INFERNO",
        handle: "@inferno_tg",
        shortId: "@inferno_tg",
        status: "Fast Reply",
        bio: "Fastest way to send files, firmware links, or chat directly on Telegram.",
        url: "https://t.me/Kaung_Sett_Lynn",
        copyValue: "https://t.me/Kaung_Sett_Lynn",
        qrValue: "https://t.me/Kaung_Sett_Lynn",
        qrCaption: "Telegram • @Kaung_Sett_Lynn"
    },
    instagram: {
        pill: '<i class="fa-brands fa-instagram"></i> Instagram',
        tag: "Gallery & Stories",
        badge: '<i class="fa-brands fa-instagram" style="color:#E4405F"></i>',
        banner: "linear-gradient(135deg, #f59e0b, #E4405F, #8b5cf6)",
        btnBg: "#E4405F",
        btnLabel: "Open Instagram",
        name: "Kaung Sett Lynn",
        handle: "@kaungsettlynn",
        shortId: "@kaungsettlynn",
        status: "Personal",
        bio: "Photography, daily life moments, and personal gallery on Instagram.",
        url: "https://www.instagram.com/inferno_exit",
        copyValue: "https://www.instagram.com/inferno_exit",
        qrValue: "https://www.instagram.com/inferno_exit",
        qrCaption: "Instagram • @inferno_exit"
    },
    wechat: {
        pill: '<i class="fa-brands fa-weixin"></i> WeChat',
        tag: "WeChat Official QR",
        badge: '<i class="fa-brands fa-weixin" style="color:#07C160"></i>',
        banner: "linear-gradient(135deg, #07C160, #34d399)",
        btnBg: "#07C160",
        btnLabel: "Open WeChat",
        name: "Kaung Sett Lynn",
        handle: "WeChat ID: kaungsettlynn",
        shortId: "kaungsettlynn",
        status: "Scan Official QR",
        bio: "Scan my official WeChat QR code below or copy my WeChat ID to add me directly.",
        url: "weixin://",
        copyValue: "kaungsettlynn",
        qrValue: "kaungsettlynn",
        qrImage: "wechat.png",
        qrCaption: "WeChat • Scan Official QR"
    }
};

const buttons = document.querySelectorAll(".platform-btn");
const showcaseCard = document.getElementById("showcaseCard");
const shineLayer = document.getElementById("shineLayer");
const showcaseBanner = document.getElementById("showcaseBanner");
const platformPill = document.getElementById("platformPill");
const platformTag = document.getElementById("platformTag");
const showcaseBadge = document.getElementById("showcaseBadge");
const showcaseName = document.getElementById("showcaseName");
const showcaseHandle = document.getElementById("showcaseHandle");
const showcaseBio = document.getElementById("showcaseBio");
const showcaseStatus = document.getElementById("showcaseStatus");
const showcaseShortId = document.getElementById("showcaseShortId");
const showcaseLink = document.getElementById("showcaseLink");
const copyBtn = document.getElementById("copyBtn");

const qrCaption = document.getElementById("qrCaption");
const qrcodeCanvas = document.getElementById("qrcodeCanvas");
const downloadQrBtn = document.getElementById("downloadQrBtn");
const copyQrTargetBtn = document.getElementById("copyQrTargetBtn");

const themeToggle = document.getElementById("themeToggle");
const sharePageBtn = document.getElementById("sharePageBtn");
const yangonClock = document.getElementById("yangonClock");
const toastBox = document.getElementById("toastBox");
const toastText = document.getElementById("toastText");

let activePlatform = "facebook";
let currentCopy = profiles.facebook.copyValue;
let currentQrValue = profiles.facebook.qrValue;

function showToast(message) {
    toastText.textContent = message;
    toastBox.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
        toastBox.classList.remove("show");
    }, 1800);
}

function generateAutoQR(text) {
    qrcodeCanvas.innerHTML = "";
    new QRCode(qrcodeCanvas, {
        text: text,
        width: 112,
        height: 112,
        colorDark: "#0f172a",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.M
    });
}

function renderQRCode(data) {
    qrcodeCanvas.innerHTML = "";

    if (data.qrImage) {
        const img = document.createElement("img");
        img.src = data.qrImage;
        img.alt = `${data.name} QR Code`;
        img.style.width = "112px";
        img.style.height = "112px";
        img.style.objectFit = "contain";
        img.style.borderRadius = "8px";
        img.style.display = "block";
        img.onerror = () => generateAutoQR(data.qrValue);
        qrcodeCanvas.appendChild(img);
        return;
    }

    generateAutoQR(data.qrValue);
}

function updateShowcase(platformKey) {
    const data = profiles[platformKey];
    if (!data) return;
    activePlatform = platformKey;

    buttons.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.platform === platformKey);
    });

    showcaseCard.classList.remove("pulse-anim");
    void showcaseCard.offsetWidth;
    showcaseCard.classList.add("pulse-anim");

    showcaseBanner.style.background = data.banner;
    platformPill.innerHTML = data.pill;
    platformTag.textContent = data.tag;
    showcaseBadge.innerHTML = data.badge;
    showcaseName.textContent = data.name;
    showcaseHandle.textContent = data.handle;
    showcaseBio.textContent = data.bio;
    showcaseStatus.textContent = data.status;
    showcaseShortId.textContent = data.shortId;
    showcaseLink.href = data.url;
    showcaseLink.style.background = data.btnBg;
    showcaseLink.querySelector("span").textContent = data.btnLabel;

    qrCaption.textContent = data.qrCaption;
    currentCopy = data.copyValue;
    currentQrValue = data.qrValue;
    renderQRCode(data);
}

buttons.forEach(btn => {
    btn.addEventListener("mouseenter", () => updateShowcase(btn.dataset.platform));
    btn.addEventListener("click", () => updateShowcase(btn.dataset.platform));
});

function copyTextWithToast(text, labelPrefix = "Copied") {
    navigator.clipboard.writeText(text).then(() => {
        showToast(`${labelPrefix}: ${text}`);
    });
}

copyBtn.addEventListener("click", () => {
    const label = copyBtn.querySelector("span");
    const icon = copyBtn.querySelector("i");
    copyTextWithToast(currentCopy, "Copied");
    label.textContent = "Copied!";
    icon.className = "fa-solid fa-check";
    icon.style.color = "#10b981";
    setTimeout(() => {
        label.textContent = "Copy";
        icon.className = "fa-regular fa-copy";
        icon.style.color = "";
    }, 1600);
});

copyQrTargetBtn.addEventListener("click", () => {
    copyTextWithToast(currentQrValue, "Copied");
});

downloadQrBtn.addEventListener("click", () => {
    const data = profiles[activePlatform];
    const img = qrcodeCanvas.querySelector("img");
    const canvas = qrcodeCanvas.querySelector("canvas");
    const dataUrl = data.qrImage ? data.qrImage : (img ? img.src : (canvas ? canvas.toDataURL("image/png") : null));

    if (!dataUrl) {
        showToast("QR image not ready yet");
        return;
    }

    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `${activePlatform}-qr-kaungsettlynn.jpg`;
    link.click();
    showToast(`Saved ${activePlatform.toUpperCase()} QR Code`);
});

sharePageBtn.addEventListener("click", async () => {
    const shareUrl = window.location.href.startsWith("http")
        ? window.location.href
        : "https://inferno.dpdns.org";

    if (navigator.share) {
        try {
            await navigator.share({
                title: "Kaung Sett Lynn | Connect",
                text: "Connect with Kaung Sett Lynn",
                url: shareUrl
            });
        } catch (_) {}
    } else {
        copyTextWithToast(shareUrl, "Link Copied");
    }
});

themeToggle.addEventListener("click", () => {
    const html = document.documentElement;
    const isNeon = html.getAttribute("data-theme") === "obsidian-neon";
    html.setAttribute("data-theme", isNeon ? "light-glass" : "obsidian-neon");
    showToast(isNeon ? "Switched to Liquid Glass" : "Switched to Obsidian Neon");
});

const supportsFinePointer = window.matchMedia("(pointer: fine)").matches;

if (supportsFinePointer) {
    showcaseCard.addEventListener("mousemove", (e) => {
        const rect = showcaseCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -4.2;
        const rotateY = ((x - centerX) / centerX) * 4.2;

        showcaseCard.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
        shineLayer.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255, 255, 255, 0.34), transparent 60%)`;
    });

    showcaseCard.addEventListener("mouseleave", () => {
        showcaseCard.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
}

function updateYangonClock() {
    const now = new Date();
    yangonClock.textContent = now.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Yangon",
        hour12: true
    });
}
updateYangonClock();
setInterval(updateYangonClock, 1000);

renderQRCode(profiles.facebook);