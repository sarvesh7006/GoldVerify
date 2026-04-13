// 1. Simulate getting HUID from URL
// Example URL: verify.html?huid=BIS12345

const params = new URLSearchParams(window.location.search);
const huid = params.get("huid");

// 2. Reference UI element
const statusDiv = document.getElementById("status");

// 3. If no HUID found
if (!huid) {
  statusDiv.innerText = "Invalid QR Code";
} else {
  // 4. Call backend verification API
  fetch(`http://localhost:3001/api/verify/${huid}`)
    .then((response) => response.json())
    .then((data) => {
      // 5. Display verification result
      if (data.verified) {
        statusDiv.innerHTML = `
          ✅ VERIFIED <br><br>
          Purity: ${data.purity} <br>
          Jeweller: ${data.jeweller.name} <br>
          Trust XP: ${data.jeweller.trustXP} <br>
          Buyback: ${data.buyback}
        `;
      } else {
        statusDiv.innerText = "❌ Gold not verified";
      }
    })
    .catch(() => {
      statusDiv.innerText = "Error contacting server";
    });
}
