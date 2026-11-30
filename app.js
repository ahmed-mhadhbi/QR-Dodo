import business from "./business.json";

const paths = {
  phone:
    '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2.1Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a18 18 0 0 1 0 18 18 18 0 0 1 0-18Z"/>',
  contact:
    '<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M3 7h4M3 12h4M3 17h4M10 17c0-3 6-3 6 0"/><circle cx="13" cy="9" r="2"/>',
  share:
    '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/>',
  instagram:
    '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none"/>',
  facebook:
    '<path d="M14 21v-8h3l.5-4H14V7c0-1 .5-2 2-2h2V1.5c-.7-.1-1.7-.2-3-.2-3 0-5 2-5 5.2V9H7v4h3v8"/>',
  youtube:
    '<path d="M21 7c-.3-1.4-1-2-2.4-2.2C16.4 4.5 12 4.5 12 4.5s-4.4 0-6.6.3C4 5 3.3 5.6 3 7a29 29 0 0 0 0 10c.3 1.4 1 2 2.4 2.2 2.2.3 6.6.3 6.6.3s4.4 0 6.6-.3C20 19 20.7 18.4 21 17a29 29 0 0 0 0-10Z"/><path d="m10 9 5 3-5 3Z"/>',
  camera:
    '<path d="M14 4H9L7 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3Z"/><circle cx="12" cy="13" r="4"/>',
  film: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 8h4M3 16h4M17 8h4M17 16h4"/>',
  design: '<path d="m12 3 9 9-9 9-9-9Z"/><path d="M12 3v18M3 12h18"/>',
  studio:
    '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4M8 21h8M8 8h8M8 12h4"/>',
  scan: '<path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3M7 12h10"/>',
  download:
    '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  link: '<path d="m10 13 4-4M8 16l-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 1 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0" transform="translate(1 1)"/>',
};
document.querySelectorAll("[data-icon]").forEach((el) => {
  el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[el.dataset.icon] || ""}</svg>`;
});
document.getElementById("year").textContent = String(new Date().getFullYear());

const dialog = document.getElementById("qr-dialog");
document
  .querySelectorAll("[data-open-qr]")
  .forEach((button) =>
    button.addEventListener("click", () => dialog.showModal()),
  );
document
  .getElementById("close-qr")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    const box = dialog.getBoundingClientRect();
    if (
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom
    )
      dialog.close();
  }
});

let toastTimeout;
function notify(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("visible"), 3500);
}
async function copyLink() {
  try {
    await navigator.clipboard.writeText(business.siteUrl);
    notify("Le lien est copié. À très bientôt !");
  } catch {
    dialog.showModal();
    notify(`Notre lien : ${business.siteUrl}`);
  }
}
document.getElementById("copy-link").addEventListener("click", copyLink);
document.getElementById("share-page").addEventListener("click", async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: business.name,
        text: "Photo, vidéo, design & studio. Donnons vie à vos idées.",
        url: business.siteUrl,
      });
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  await copyLink();
});
