
const input = document.getElementById("linkInput");
const button = document.getElementById("redirectBtn");
const status = document.getElementById("status");

button.addEventListener("click", async () => {
  const value = input.value.trim();

  if (!value) {
    status.textContent = "Masukkan URL terlebih dahulu.";
    return;
  }

  let url;

  try {
    url = new URL(value);

    if (!["http:", "https:"].includes(url.protocol)) {
      throw new Error("Invalid protocol");
    }
  } catch {
    status.textContent = "URL tidak valid.";
    return;
  }

  status.textContent = "Membuka URL...";

  window.location.assign(url.href);
});
