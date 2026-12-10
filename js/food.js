document.addEventListener("DOMContentLoaded", () => {
    const photoInput = document.getElementById("foodPhoto");
    const previewWrapper = document.getElementById("previewWrapper");
    const previewImg = document.getElementById("previewFood");
    const titleInput = document.getElementById("foodTitle");
    const spotInput = document.getElementById("foodSpot");
    const commentInput = document.getElementById("foodComment");
    const saveBtn = document.getElementById("saveFood");
    const foodList = document.getElementById("food-list");

    let currentImageData = "";

    // 写真選択時のプレビュー表示＆圧縮処理
    photoInput.addEventListener("change", async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try {
            currentImageData = await PilgrimageDB.compressImage(file);
            previewImg.src = currentImageData;
            previewWrapper.style.display = "block";
        } catch (err) {
            alert("画像の読み込みに失敗しました。");
        }
    });

    // 保存ボタンクリック時
    saveBtn.addEventListener("click", async () => {
        const title = titleInput.value.trim();
        const spot = spotInput.value.trim();
        const comment = commentInput.value.trim();

        if (!title) {
            alert("料理名・店名を入力してください。");
            titleInput.focus();
            return;
        }

        await PilgrimageDB.addPost({
            type: "food",
            title: title,
            spot: spot || "四国遍路道中",
            comment: comment,
            image: currentImageData
        });

        // フォームをリセット
        photoInput.value = "";
        currentImageData = "";
        previewWrapper.style.display = "none";
        titleInput.value = "";
        spotInput.value = "";
        commentInput.value = "";

        renderFoodList();
    });

    // 保存済みグルメ一覧を描画
    async function renderFoodList() {
        const posts = await PilgrimageDB.getPosts("food");
        foodList.innerHTML = "";

        if (posts.length === 0) {
            // 現在の言語が英語かどうかをあらゆる手段で判定
            const isEn =
                document.documentElement.lang === "en" ||
                document.body.classList.contains("lang-en") ||
                Object.values(localStorage).includes("en");

            // 修正後（foodList に書き換えてグルメ用の英語メッセージにする）
            const jaMsg = `<span class="no-break">まだ遍路グルメの記録が</span><span class="no-break">ありません。</span><span class="no-break">上のフォームから</span><span class="no-break">美味しい思い出を</span><span class="no-break">残してみましょう！</span>`;
            const enMsg = "No Henro gourmet logs yet. Record your delicious memories using the form above!";
            foodList.innerHTML = `<div class="glass-card empty-message" data-en="${enMsg}">${isEn ? enMsg : jaMsg}</div>`;
            return;

        }

        posts.forEach((post) => {
            const dateStr = new Date(post.createdAt).toLocaleDateString("ja-JP");
            const card = document.createElement("article");
            card.className = "glass-card post-card";

            const imgHtml = post.image
                ? `<img src="${post.image}" alt="${escapeHtml(post.title)}" class="post-img">`
                : "";

            card.innerHTML = `
                ${imgHtml}
                <div class="post-body">
                    <div class="post-meta">
                        <span>📍 ${escapeHtml(post.spot)}</span>
                        <span>${dateStr}</span>
                    </div>
                    <h4 class="post-title">${escapeHtml(post.title)}</h4>
                    <p class="post-comment">${escapeHtml(post.comment)}</p>
                    <button type="button" class="btn-delete" data-id="${post.id}">削除</button>
                </div>
            `;

            card.querySelector(".btn-delete").addEventListener("click", async () => {
                if (confirm("このグルメ記録を削除しますか？")) {
                    await PilgrimageDB.deletePost(post.id);
                    renderFoodList();
                }
            });

            foodList.appendChild(card);
        });
    }

    function escapeHtml(str) {
        if (!str) return "";
        return str.replace(/[&<>"']/g, (m) => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
        }[m]));
    }

    // 初回読み込み時に一覧表示
    renderFoodList();
});
