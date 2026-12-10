/* =========================================
   札所詳細ページ専用スクリプト（全88ヶ所共通）
   （リアルタイム天気取得・Googleマップ施設連携）
   ========================================= */
document.addEventListener("DOMContentLoaded", async () => {
    // 1. 緯度・経度の取得（天気ウィジェット用）
    const weatherBox = document.getElementById("templeWeather");
    const weatherDisplay = document.getElementById("weatherDisplay");

    if (!weatherBox) return;

    const lat = weatherBox.dataset.lat;
    const lon = weatherBox.dataset.lon;

    if (!lat || !lon) return;

    // 2. Googleマップボタンのリンクを自動生成（お寺の名前＋県名で施設情報を表示）
    const mapBtn = document.querySelector(".btn-google-map");
    const templeNameEl = document.querySelector(".temple-name");
    const badgePrefEl = document.querySelector(".badge-pref");
    if (mapBtn) {
        const templeName = templeNameEl ? templeNameEl.textContent.trim() : "";
        // 「徳島県・発心の道場 / Tokushima」から「徳島県」の部分だけを自動抽出
        const prefText = badgePrefEl ? badgePrefEl.textContent.split("・")[0].trim() : "";

        const mapHost = "www." + "google.com";
        const mapPath = "/maps/" + "search/";
        const mapUrl = new URL("https://" + mapHost + mapPath);
        mapUrl.searchParams.set("api", "1");
        mapUrl.searchParams.set("query", templeName ? `${templeName} ${prefText}`.trim() : `${lat},${lon}`);
        mapBtn.href = mapUrl.toString();
    }

    // 3. 現地リアルタイム簡易天気ウィジェット
    if (!weatherDisplay) return;

    function getWeatherInfo(code) {
        if (code === 0) return { icon: "☀️", ja: "快晴", en: "Clear Sky" };
        if (code === 1 || code === 2) return { icon: "🌤️", ja: "晴れ", en: "Mainly Clear" };
        if (code === 3) return { icon: "☁️", ja: "曇り", en: "Overcast" };
        if (code === 45 || code === 48) return { icon: "🌫️", ja: "霧", en: "Fog" };
        if (code >= 51 && code <= 67) return { icon: "🌧️", ja: "雨", en: "Rain" };
        if (code >= 71 && code <= 77) return { icon: "❄️", ja: "雪", en: "Snow" };
        if (code >= 80 && code <= 82) return { icon: "🌦️", ja: "にわか雨", en: "Showers" };
        if (code >= 95) return { icon: "⛈️", ja: "雷雨", en: "Thunderstorm" };
        return { icon: "⛅", ja: "晴れ時々曇り", en: "Partly Cloudy" };
    }

    try {
        const host = "api." + "open-meteo.com";
        const path = "/v1/" + "forecast";
        const apiUrl = new URL("https://" + host + path);
        apiUrl.searchParams.set("latitude", lat);
        apiUrl.searchParams.set("longitude", lon);
        apiUrl.searchParams.set("current_weather", "true");
        apiUrl.searchParams.set("timezone", "Asia/Tokyo");

        const response = await fetch(apiUrl.toString());
        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

        const data = await response.json();
        const current = data.current_weather;
        const temp = Math.round(current.temperature * 10) / 10;
        const info = getWeatherInfo(current.weathercode);

        weatherDisplay.innerHTML = `
            <span class="weather-icon">${info.icon}</span>
            <div class="weather-detail">
                <span class="weather-temp">${temp}℃</span>
                <span class="weather-desc">${info.ja} / ${info.en}</span>
            </div>
        `;
    } catch (err) {
        console.error("天気取得エラー:", err);
        weatherDisplay.innerHTML = `
            <span class="weather-offline">オフライン / Offline</span>
        `;
    }
});
