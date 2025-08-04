function createTrackingLink() {
  const targetUrl = document.getElementById("targetUrl").value;
  if (!targetUrl) return alert("Masukkan URL dulu!");

  const id = Math.random().toString(36).substr(2, 9);
  const trackingUrl = `${window.location.origin}/track.html?id=${id}&redirect=${encodeURIComponent(targetUrl)}`;

  document.getElementById("trackingLink").innerHTML = `<a href="${trackingUrl}" target="_blank">${trackingUrl}</a>`;
  document.getElementById("copyBtn").style.display = "inline-block";
  window.generatedLink = trackingUrl;
}

function copyLink() {
  navigator.clipboard.writeText(window.generatedLink).then(() => {
    alert("Link berhasil dicopy!");
  });
}