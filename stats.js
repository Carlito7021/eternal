
/* =========================
   ETERNAL STATISTICS
   ========================= */

const API_URL = "https://SEU-BACKEND.onrender.com";

const totalElement = document.getElementById("totalDownloads");
const todayElement = document.getElementById("todayDownloads");

const statusElement = document.getElementById("connectionStatus");
const indicator = document.querySelector(".status-indicator");

const updateElement = document.getElementById("lastUpdate");
const refreshButton = document.getElementById("refreshButton");


async function carregarEstatisticas() {

    try {

        const response = await fetch(
            `${API_URL}/api/stats`,
            { cache: "no-store" }
        );

        if (!response.ok) {
            throw new Error("API unavailable");
        }

        const data = await response.json();

        totalElement.textContent =
            Number(data.total_downloads).toLocaleString("en-US");

        todayElement.textContent =
            Number(data.downloads_today).toLocaleString("en-US");

        statusElement.textContent = "DATABASE CONNECTED";

        indicator.classList.remove("offline");
        indicator.classList.add("online");

        updateElement.textContent =
            new Date().toLocaleTimeString();

    } catch (error) {

        console.error("Statistics error:", error);

        statusElement.textContent = "DATABASE OFFLINE";

        indicator.classList.remove("online");
        indicator.classList.add("offline");

        totalElement.textContent = "--";
        todayElement.textContent = "--";

    }

}


/* MANUAL REFRESH */

refreshButton.addEventListener("click", () => {

    carregarEstatisticas();

});


/* AUTOMATIC REFRESH */

carregarEstatisticas();

setInterval(carregarEstatisticas, 30000);
