/* ===== EDIT YOUR 2 VIDEOS HERE =====
   video: YouTube / Vimeo link, athva file path e.g. "assets/video1.mp4"
   thumb: thumbnail image path (9:16 vertical best) */
const PROJECTS = [
  { title: "Podcast_edit", category: "Podcast Edit and visuals", video: "assets/upload_github.mp4", thumb: "assets/podcast.png" },
  { title: "Cinematic", category: "Cinematic Video", video: "assets/upload_github_2.mp4", thumb: "assets/cinamatic.jpg" }
];

document.documentElement.classList.add("js");
const $ = s => document.querySelector(s);
const modal = $("#modal"), player = $("#player"), nav = $("#links"), menu = $(".menu");

// Turns a normal YouTube/Vimeo link into an embeddable one
function embedUrl(url) {
  let m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/);
  if (m) return `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0`;
  m = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
  if (m) return `https://player.vimeo.com/video/${m[1]}?autoplay=1${m[2] ? "&h=" + m[2] : ""}`;
  return null;
}

function openVideo(p) {
  const src = embedUrl(p.video);
  if (/\.(mp4|webm)$/i.test(p.video)) {
    const v = document.createElement("video");
    Object.assign(v, { src: p.video, controls: true, autoplay: true, playsInline: true });
    player.replaceChildren(v);
  } else if (src) {
    const f = document.createElement("iframe");
    f.src = src;
    f.title = p.title;
    f.allow = "autoplay; fullscreen; picture-in-picture";
    f.allowFullscreen = true;
    player.replaceChildren(f);
  } else {
    player.textContent = "This video hasn't been added yet.";
  }
  modal.showModal();
}

const driveCard = $("#projects .drive");
PROJECTS.forEach(p => {
  const card = document.createElement("button");
  card.className = "work-card";
  card.setAttribute("aria-label", `Play ${p.title}`);
  card.innerHTML = `${p.thumb ? `<img src="${p.thumb}" alt="" loading="lazy">` : ''}<i class="play"></i>
    <span class="meta"><small>${p.category}</small><b>${p.title}</b></span>`;
  card.onclick = () => openVideo(p);
  $("#projects").insertBefore(card, driveCard);
});

$(".close").onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };
modal.onclose = () => player.replaceChildren(); // stops playback

function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}
menu.onclick = () => setMenu(!nav.classList.contains("open"));
nav.onclick = () => setMenu(false);
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

const io = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
}), { rootMargin: "0px 0px -60px" });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

$("#year").textContent = new Date().getFullYear();

// Navbar: scroll par nani + solid, ane chalu section ni link highlight
const header = $(".nav");
const onScroll = () => {
  header.classList.toggle("scrolled", scrollY > 40);
  let id = "";
  document.querySelectorAll("main section").forEach(sec => { if (sec.getBoundingClientRect().top < innerHeight * .4) id = sec.id; });
  nav.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.hash === "#" + id));
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();
