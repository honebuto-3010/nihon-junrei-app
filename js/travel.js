document.addEventListener("DOMContentLoaded", () => {
    const photoInput = document.getElementById("travelPhoto");
    const previewWrapper = document.getElementById("previewTravelWrapper");
    const previewImg = document.getElementById("previewTravel");
    const titleInput = document.getElementById("travelTitle");
    const spotSelect = document.getElementById("travelSpot");
    const commentInput = document.getElementById("travelComment");
    const saveBtn = document.getElementById("saveTravel");
    const travelList = document.getElementById("travelList");

    let currentImageData = "";
    // ▼ 現在の言語が英語かどうかを判定する共通ヘルパー
    const isEn = () => localStorage.getItem("shikoku88_lang") === "en";

    // 写真選択時のプレビュー表示＆圧縮処理
    photoInput.addEventListener("change", async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try {
            currentImageData = await PilgrimageDB.compressImage(file);
            previewImg.src = currentImageData;
            previewWrapper.style.display = "block";
        } catch (err) {
            alert(isEn() ? "Failed to load the image." : "画像の読み込みに失敗しました。");
        }
    });

    // 保存ボタンクリック時
    saveBtn.addEventListener("click", async () => {
        const title = titleInput.value.trim();
        const spot = spotSelect.value;
        const comment = commentInput.value.trim();

        if (!title) {
            alert(isEn() ? "Please enter the temple name or location." : "札所名・場所を入力してください。");
            titleInput.focus();
            return;
        }

        await PilgrimageDB.addPost({
            type: "travel",
            title: title,
            spot: spot,
            comment: comment,
            image: currentImageData
        });

        // フォームをリセット
        photoInput.value = "";
        currentImageData = "";
        previewWrapper.style.display = "none";
        titleInput.value = "";
        commentInput.value = "";

        renderTravelList();
    });

    // 保存済み巡礼記一覧を描画
    async function renderTravelList() {
        const posts = await PilgrimageDB.getPosts("travel");
        travelList.innerHTML = "";

        if (posts.length === 0) {
            // travel.js の 0件表示部分のイメージ
            const jaMsg = `<span class="no-break">まだ巡礼記の記録が</span><span class="no-break">ありません。</span><span class="no-break">上のフォームから</span><span class="no-break">参拝の思い出を</span><span class="no-break">残してみましょう！</span>`;
            const enMsg = "No pilgrimage journals yet. Record your temple visit using the form above!";
            travelList.innerHTML = `<div class="glass-card empty-message" data-en="${enMsg}">${isEn() ? enMsg : jaMsg}</div>`;
            return;
        }

        // エリア名の英語変換マップ
        const spotEnMap = {
            "徳島県（発心の道場）": "Tokushima (Dojo of Awakening)",
            "高知県（修行の道場）": "Kochi (Dojo of Ascetic Training)",
            "愛媛県（菩提の道場）": "Ehime (Dojo of Enlightenment)",
            "香川県（涅槃の道場）": "Kagawa (Dojo of Nirvana)",
            "高野山（お礼参り）": "Mount Koya (Orei-mairi)"
        };

        posts.forEach((post) => {
            const dateStr = new Date(post.createdAt).toLocaleDateString(isEn() ? "en-US" : "ja-JP");
            const spotEn = spotEnMap[post.spot] || post.spot;
            const card = document.createElement("article");
            card.className = "glass-card post-card";

            const imgHtml = post.image
                ? `<img src="${post.image}" alt="${escapeHtml(post.title)}" class="post-img">`
                : "";

            card.innerHTML = `
                ${imgHtml}
                <div class="post-body">
                    <div class="post-meta">
                        <span data-en="⛩️ ${escapeHtml(spotEn)}">⛩️ ${escapeHtml(isEn() ? spotEn : post.spot)}</span>
                        <span>${dateStr}</span>
                    </div>
                    <h4 class="post-title">${escapeHtml(post.title)}</h4>
                    <p class="post-comment">${escapeHtml(post.comment)}</p>
                    <button type="button" class="btn-delete" data-id="${post.id}" data-en="Delete">${isEn() ? "Delete" : "削除"}</button>
                </div>
            `;

            card.querySelector(".btn-delete").addEventListener("click", async () => {
                const confirmMsg = isEn() ? "Delete this pilgrimage journal?" : "この巡礼記を削除しますか？";
                if (confirm(confirmMsg)) {
                    await PilgrimageDB.deletePost(post.id);
                    renderTravelList();
                }
            });

            travelList.appendChild(card);
        });
    }

    function escapeHtml(str) {
        if (!str) return "";
        return str.replace(/[&<>"']/g, (m) => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "'"
        }[m]));
    }

    renderTravelList();
});
