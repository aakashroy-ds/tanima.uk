// ---- Edit your content here ----
// Put your images in assets/images/ using these file names (or change the names).
const gifts = [
  ["Silver jewellery", "gift-silver.jpg"],
  ["Gold jewellery", "gift-gold.jpg"],
  ["Gifts for her", "gift-her.jpg"],
  ["Most popular gifts", "gift-popular.jpg"],
];

const categories = [
  ["Necklaces and pendants", "cat-necklaces.jpg"],
  ["Bracelets", "cat-bracelets.jpg"],
  ["Earrings", "cat-earrings.jpg"],
  ["Rings", "cat-rings.jpg"],
  ["Wedding bands", "cat-bands.jpg"],
  ["Watches", "cat-watches.jpg"],
];

const homeTiles = [
  ["Glassware and barware", "home-glass.jpg"],
  ["Gifts for the home", "home-gifts.jpg"],
];

const products = [
  ["Orbit pendant in sterling silver", 260, "product-1.jpg"],
  ["Linea bangle in yellow gold", 1200, "product-2.jpg"],
  ["Dewdrop earrings in silver", 320, "product-3.jpg"],
  ["Knot ring in rose gold", 875, "product-4.jpg"],
  ["Heart tag bracelet in silver", 410, "product-5.jpg"],
  ["Pearl drop necklace", 690, "product-6.jpg"],
  ["Loop hoops in yellow gold", 950, "product-7.jpg"],
  ["Twine band in platinum", 1150, "product-8.jpg"],
];
// --------------------------------

const media = (file, alt) =>
  `<div class="media" data-label="assets/images/${file}">
     <img src="assets/images/${file}" alt="${alt}">
   </div>`;

function renderTiles(id, items) {
  document.getElementById(id).innerHTML = items
    .map(([name, file]) => `<a class="tile" href="#products">${media(file, name)}<span>${name}</span></a>`)
    .join("");
}

renderTiles("gift-grid", gifts);
renderTiles("category-grid", categories);
renderTiles("home-grid", homeTiles);

const carousel = document.getElementById("carousel");
carousel.innerHTML = products
  .map(([name, price, file]) => `
    <article class="product">
      ${media(file, name)}
      <p>${name}</p>
      <p class="price">£${price.toLocaleString("en-GB")}</p>
      <button class="add">Add to bag</button>
    </article>`)
  .join("");

// Remove missing images so the placeholder label shows instead
document.querySelectorAll(".media img").forEach((img) => {
  const drop = () => img.remove();
  if (img.complete && img.naturalWidth === 0) drop();
  else img.addEventListener("error", drop);
});

// Videos stay hidden until the file exists and loads
const toggle = document.querySelector(".video-toggle");
document.querySelectorAll("video").forEach((video) => {
  video.style.display = "none";
  const show = () => {
    video.style.display = "";
    if (video.closest(".hero")) {
      toggle.hidden = false;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        video.pause();
        toggle.textContent = "Play video";
      }
    }
  };
  if (video.readyState >= 1) show();
  else video.addEventListener("loadedmetadata", show);
});

toggle.addEventListener("click", () => {
  const video = document.querySelector(".hero video");
  if (video.paused) video.play();
  else video.pause();
  toggle.textContent = video.paused ? "Play video" : "Pause video";
});

// Carousel arrows
const move = (direction) =>
  carousel.scrollBy({ left: direction * carousel.clientWidth, behavior: "smooth" });
document.getElementById("prev").addEventListener("click", () => move(-1));
document.getElementById("next").addEventListener("click", () => move(1));

// Bag counter (demo only: resets on refresh)
let bag = 0;
carousel.addEventListener("click", (e) => {
  if (!e.target.matches(".add")) return;
  document.getElementById("bag-count").textContent = ++bag;
  e.target.textContent = "Added to bag";
});

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", () => {
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
});

// Newsletter (demo only: nothing is sent)
document.getElementById("signup").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("signup-msg").textContent =
    "This is a demo form, so your email was not sent anywhere.";
  e.target.reset();
});
