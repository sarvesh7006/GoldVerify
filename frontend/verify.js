const params = new URLSearchParams(window.location.search);
const huid = params.get("huid");

const statusDiv = document.getElementById("status");
const detailsDiv = document.getElementById("details");

if (!huid) {
  statusDiv.className = "status failed";
  statusDiv.innerText = "Invalid QR Code";
} else {
  fetch(`http://localhost:3001/api/verify/${huid}`)
    .then(res => res.json())
    .then(data => {
      if (!data.verified) {
        statusDiv.className = "status failed";
        statusDiv.innerText = "❌ Gold not verified";
        return;
      }

      // ✅ VERIFIED CASE
      statusDiv.className = "status verified";
      statusDiv.innerText = "✅ Gold Verified";

      document.getElementById("huid").innerText = data.gold.huid;
      document.getElementById("purity").innerText = data.gold.purity;
      document.getElementById("weight").innerText = data.gold.weight;

      document.getElementById("shop").innerText = data.jeweller.shopName;
      document.getElementById("trust").innerText = data.jeweller.trustXP;

      // 🔐 THIS IS THE LINE YOU ASKED ABOUT
      document.getElementById("buyback").innerText =
        data.buyback + " | 🔐 Blockchain Verified";

      detailsDiv.classList.remove("hidden");
    })
    .catch(() => {
      statusDiv.className = "status failed";
      statusDiv.innerText = "Server error. Try again later.";
    });
}
