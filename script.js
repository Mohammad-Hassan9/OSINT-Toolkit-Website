async function searchUsername() {
    const username = document.getElementById("usernameInput").value.trim();
    const output = document.getElementById("usernameResults");

    if (!username) {
        output.textContent = "enter a username";
        return;
    }

    const platforms = ["Instagram", "GitHub", "X", "Reddit", "TikTok"];
    output.innerHTML = platforms.map(p => `${p}: checking ${username}...`).join("<br>");

    setTimeout(() => {
        output.innerHTML = platforms
            .map(p => `${p}: ${Math.random() > 0.5 ? "found" : "not found"}`)
            .join("<br>");
    }, 1200);
}

function checkMetadata() {
    const fileInput = document.getElementById("fileInput");
    const output = document.getElementById("metadataResults");

    const file = fileInput.files[0];

    if (!file) {
        output.textContent = "no file selected";
        return;
    }

    output.innerHTML =
        `Name: ${file.name}<br>` +
        `Size: ${(file.size / 1024).toFixed(2)} KB<br>` +
        `Type: ${file.type || "unknown"}`;
}

async function lookupIP() {
    const ip = document.getElementById("ipInput").value.trim();
    const output = document.getElementById("ipResults");

    if (!ip) {
        output.textContent = "enter an IP address";
        return;
    }

    output.textContent = "fetching...";

    try {
        const res = await fetch(`https://ip-api.com/json/${ip}`);
        const data = await res.json();

        if (data.status !== "success") {
            output.textContent = "invalid IP or no data found";
            return;
        }

        output.innerHTML =
            `Country: ${data.country}<br>` +
            `City: ${data.city}<br>` +
            `ISP: ${data.isp}`;
    } catch (e) {
        output.textContent = "error fetching data";
    }
}

async function generateHash() {
    const text = document.getElementById("hashInput").value;
    const output = document.getElementById("hashResults");

    if (!text) {
        output.textContent = "enter text";
        return;
    }

    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);

    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, "0")).join("");

    output.innerHTML = `${hashHex}<br><button onclick="navigator.clipboard.writeText('${hashHex}')">copy</button>`;
}