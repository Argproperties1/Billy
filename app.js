/* -------- Floating Hearts -------- */
const heartsEl = document.getElementById("hearts");
let heartsOn = true;

function spawnHeart(){
if(!heartsOn) return;
const h = document.createElement("div");
h.className = "heart";
h.style.left = Math.random()*100 + "%";
h.style.bottom = "-20px";
heartsEl.appendChild(h);

setTimeout(()=>h.remove(), 9000);
}

setInterval(spawnHeart, 900);

/* Toggle floating hearts */
function toggleFloating(){
heartsOn = !heartsOn;
heartsEl.style.opacity = heartsOn ? "1" : "0.15";
}

/* -------- Sections -------- */
function openSection(id){
document.querySelectorAll(".section").forEach(s=>s.style.display="none");
document.getElementById(id).style.display = "block";
window.scrollTo({top: document.getElementById(id).offsetTop - 20, behavior:'smooth'});
}

/* Show letter on load */
openSection("letter");

/* -------- Typewriter -------- */
const fullLetter = `I hope your new year unfolds softly, beautifully, and in your own time.
 . 💗`;

let index = 0;
let typingTimer;
const typedArea = document.getElementById("typedArea");

function typeWriter(){
if(index <= fullLetter.length){
typedArea.textContent = fullLetter.slice(0,index);
index++;
typingTimer = setTimeout(typeWriter, 25 + Math.random()*20);
}
}
setTimeout(typeWriter, 500);

function revealFull(){
clearTimeout(typingTimer);
typedArea.textContent = fullLetter;
index = fullLetter.length;
}

function rewindType(){
clearTimeout(typingTimer);
typedArea.textContent = "";
index = 0;
setTimeout(typeWriter, 300);
}

/* -------- Gallery Lightbox -------- */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxVid = document.getElementById("lightboxVid");

function openLightbox(src){
lightbox.style.display = "flex";
lightboxVid.style.display = "none";
lightboxImg.style.display = "block";
lightboxImg.src = src;
}

function openLightboxVideo(src){
lightbox.style.display = "flex";
lightboxImg.style.display = "none";
lightboxVid.style.display = "block";
lightboxVid.src = src;
lightboxVid.play().catch(()=>{});
}

function closeLightbox(e){
if(e.target === lightbox){
lightbox.style.display = "none";
lightboxVid.pause();
lightboxVid.currentTime = 0;
}
}

/* -------- Gift -------- */
const giftBox = document.getElementById("giftBox");
const giftReveal = document.getElementById("giftReveal");
const giftVideo = document.getElementById("giftVideo");
const popSound = document.getElementById("popSound");

function openGift(){
popSound.play().catch(()=>{});
giftBox.classList.add("open");
setTimeout(()=>{ giftReveal.style.display = "block"; }, 500);

if(giftVideo && giftVideo.querySelector("source")){
giftVideo.style.display = "block";
giftVideo.play().catch(()=>{});
}
}

/* -------- Background Music -------- */
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

let musicPlaying = false;

musicToggle.addEventListener("click", () => {
if(!musicPlaying){
bgMusic.play().then(()=> {
musicPlaying = true;
musicToggle.textContent = "⏸ Pause Music";
}).catch(()=>{});
} else {
bgMusic.pause();
musicPlaying = false;
musicToggle.textContent = "▶ Play Music";
}
});

// -----------------------------
// LOGIN FUNCTION
// -----------------------------
function loginUser() {
const usernameInput = document.getElementById("username").value.trim();
const dobInput = document.getElementById("dob").value.trim();

// SET YOUR LOGIN DETAILS HERE
const correctUsername = "Bilkisu"; // username
const correctDOB = "03/12/2005"; // date of birth

if (usernameInput === correctUsername && dobInput === correctDOB) {
window.location.href = "Birthday.html"; // redirect to your birthday website
} else {
alert("Incorrect name or date of birth. Please try again ❤️");
}
}

// -----------------------------
// FLOATING HEARTS ANIMATION
// -----------------------------
function createHeart() {
const heart = document.createElement("div");
heart.classList.add("heart");
heart.innerHTML = "💗";
heart.style.left = Math.random() * 100 + "vw";
heart.style.animationDuration = (3 + Math.random() * 3) + "s";

document.getElementById("hearts-container").appendChild(heart);

setTimeout(() => heart.remove(), 6000);
}

setInterval(createHeart, 500);

// --- CLICK TO ENLARGE IMAGES ---
const galleryImages = document.querySelectorAll(".gallery img");
const previewBox = document.getElementById("imgPreview");
const previewImg = document.getElementById("previewImg");
const closeBtn = document.getElementById("closePreview");

galleryImages.forEach(img => {
img.addEventListener("click", () => {
previewImg.src = img.src;
previewBox.classList.remove("hidden");
});
});

closeBtn.addEventListener("click", () => {
previewBox.classList.add("hidden");
});

function playMusic() {
const music = document.getElementById("bgMusic");
music.play();
document.getElementById("playMusicBtn").style.display = "none";
}

// === ROSE GIFT ANIMATION ===
const roseGiftBox = document.getElementById("roseGiftBox");
const roseScene = document.querySelector(".rose-scene");
const roseMessage = document.getElementById("roseMessage");
const roseSound = document.getElementById("roseSound");
const roseSparkles = document.getElementById("roseSparkles");

function playRoseGift() {
if (!roseGiftBox || !roseScene) return;

// prevent replay spam
if (roseGiftBox.classList.contains("rose-opened")) return;

roseGiftBox.classList.add("rose-opened");
roseScene.classList.add("rose-opened");
if (roseMessage) {
roseMessage.classList.add("show");
}

// sound
if (roseSound) {
roseSound.currentTime = 0;
roseSound.play().catch(() => {});
}

// sparkles around the rose
if (roseSparkles) {
for (let i = 0; i < 18; i++) {
const s = document.createElement("span");
s.className = "rose-sparkle";
s.textContent = "✨";
s.style.left = 40 + Math.random() * 20 + "%"; // roughly center
s.style.bottom = 90 + Math.random() * 40 + "px"; // near bottom of rose
s.style.animationDelay = (Math.random() * 0.6) + "s";
roseSparkles.appendChild(s);
setTimeout(() => s.remove(), 2300);
}
}
}

if (roseGiftBox) {
roseGiftBox.addEventListener("click", playRoseGift);
}

document.querySelectorAll("img").forEach(img => {
img.addEventListener("click", function () {
document.getElementById("zoomImg").src = this.src;
document.getElementById("zoomModal").style.display = "flex";
});
});

document.getElementById("zoomModal").addEventListener("click", function () {
this.style.display = "none";
});

function openViewer(src, type) {
const overlay = document.getElementById("viewerOverlay");
const img = document.getElementById("viewerImage");
const vid = document.getElementById("viewerVideo");

if (type === "image") {
img.src = src;
img.style.display = "block";
vid.style.display = "none";
} else {
vid.src = src;
vid.style.display = "block";
img.style.display = "none";
}

overlay.style.display = "flex";
}

function closeViewer() {
const overlay = document.getElementById("viewerOverlay");
const vid = document.getElementById("viewerVideo");

overlay.style.display = "none";
vid.pause();
}

// Lightbox for images and videos
document.querySelectorAll('.media-item').forEach(item => {
item.addEventListener('click', function () {
const src = this.getAttribute('src');

const lightbox = document.createElement('div');
lightbox.classList.add('lightbox');

lightbox.innerHTML = `
<div class="lightbox-content">
${
this.tagName === 'VIDEO'
? `<video src="${src}" controls autoplay></video>`
: `<img src="${src}" />`
}
</div>
`;

document.body.appendChild(lightbox);

lightbox.addEventListener('click', () => {
lightbox.remove();
});
});
});

document.querySelectorAll("img").forEach(img => {
img.addEventListener("click", function () {
const modal =document.getElementById("zoomImg").src = this.src;
const modalImg =document.getElementById("zoomModal").style.display = "flex";
});
});

document.getElementById("zoomModal").addEventListener("click", function () {
this.style.display = "none";
});

function openLetter() {
window.location.href = "letter.html";
}

function openLetter() {
const letterBox = document.getElementById("letter-container");

if (letterBox.style.display !== "block") {
letterBox.style.display = "block";
}
}

// === IMAGE & VIDEO ZOOM VIEWER ===
const overlay = document.getElementById("viewerOverlay");
const viewerImg = document.getElementById("viewerImg");
const viewerVideo = document.getElementById("viewerVideo");
const viewerClose = document.getElementById("viewerClose");

// Attach click to every gallery item
document.querySelectorAll(".gallery-item").forEach(item => {
item.addEventListener("click", () => {
const src = item.getAttribute("src");
const isVideo = item.tagName.toLowerCase() === "video";

overlay.style.display = "flex";

if (isVideo) {
viewerVideo.src = src;
viewerVideo.style.display = "block";
viewerImg.style.display = "none";
viewerVideo.play();
} else {
viewerImg.src = src;
viewerImg.style.display = "block";
viewerVideo.style.display = "none";
viewerVideo.pause();
viewerVideo.src = "";
}
});
});

// Close actions
function closeViewer() {
overlay.style.display = "none";
viewerVideo.pause();
viewerVideo.src = "";
}

viewerClose.addEventListener("click", closeViewer);
overlay.addEventListener("click", (e) => {
if (e.target === overlay) closeViewer();
});
