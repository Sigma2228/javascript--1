const gallery = document.querySelector(".js-gallery");
const lightbox = document.querySelector(".js-lightbox");
const lightboxImg = document.querySelector(".lightbox__image");
const closeBtn = document.querySelector('[data-action="close-lightbox"]');
const overlay = document.querySelector(".lightbox__overlay");

gallery.addEventListener("click", onGalleryClick);

function onGalleryClick(e) {
  e.preventDefault();

  if (e.target.nodeName !== "IMG") return;

  lightbox.classList.add("is-open");

  lightboxImg.src = e.target.dataset.source;
  lightboxImg.alt = e.target.alt;

  window.addEventListener("keydown", onEscKeyPress);
}

closeBtn.addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);

function closeModal() {
  lightbox.classList.remove("is-open");

  lightboxImg.src = "";
  lightboxImg.alt = "";

  window.removeEventListener("keydown", onEscKeyPress);
}

function onEscKeyPress(e) {
  if (e.code === "Escape") {
    closeModal();
  }
}