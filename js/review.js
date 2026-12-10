document.addEventListener("DOMContentLoaded", () => {
    const reviewList = document.getElementById("reviewList");
    const postCount = document.getElementById("postCount");
    const filterBtns = document.querySelectorAll(".filter-btn");
    const modal = document.getElementById("reviewModal");
    const closeModalBtn = document.getElementById("closeModal");
    const reviewDetail = document.getElementById("reviewDetail");

    let currentFilter = "all";
    // ▼ 現在の言語が英語かどうかを判定する共通ヘルパー
    const isEn = () => localStorage.getItem("shikoku88_lang") === "en";

    // エリア名の英語変換マップ
    const spotEnMap = {
        "徳島県（発心の道場）": "Tokushima (Dojo of Awakening)",
        "高知県（修行の道場）": "Kochi (Dojo of Ascetic Training)",
        "愛媛県（菩提の道場）": "Ehime (Dojo of Enlightenment)",
        "香川県（涅槃の道場）": "Kagawa (Dojo of Nirvana)",
        "高野山（お礼参り）": "Mount Koya (Orei-mairi)",
        "徳島県": "Tokushima",
        "高知県": "Kochi",
        "愛媛県": "Ehime",
        "香川県": "Kagawa"
    };

    // フィルタータブの切り替え
    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.dataset.filter;
            renderGallery();
        });
    });

    // ギャラリー描画
    async function renderGallery() {
        const typeParam = currentFilter === "all" ? null : currentFilter;
        const posts = await PilgrimageDB.getPosts(typeParam);

        // 件数表示（「全 ○ 件」 / 「Total: ○ posts」）※ボタンを押した瞬間も切り替わるように data-en も付与
        const jaCount = `全 ${posts.length} 件`;
        const enCount = posts.length === 1 ? "Total: 1 post" : `Total: ${posts.length} posts`;
        postCount.dataset.ja = jaCount;
        postCount.dataset.en = enCount;
        postCount.textContent = isEn() ? enCount : jaCount;

            reviewList.innerHTML = "";
        if (posts.length === 0) {
            const jaMsg = `<span class="no-break">まだ保存された</span><span class="no-break">巡礼記・グルメ記録が</span><span class="no-break">ありません。</span>`;
            const enMsg = "No saved journals or gourmet logs yet.";

            // data-en にはプレーンテキストを保持しつつ、表示用HTMLをセット
            reviewList.innerHTML = `<div class="glass-card empty-message" data-en="${enMsg}">${isEn() ? enMsg : jaMsg}</div>`;
            return;
        }

        posts.forEach((post) => {
            const dateStr = new Date(post.createdAt).toLocaleDateString(isEn() ? "en-US" : "ja-JP");
            const isTravel = post.type === "travel";
            const jaBadge = isTravel ? "⛩️ 札所巡礼記" : "🍜 遍路グルメ";
            const enBadge = isTravel ? "⛩️ Temple Journal" : "🍜 Henro Gourmet";
            const badgeClass = isTravel ? "travel" : "food";
            const spotEn = spotEnMap[post.spot] || post.spot;

            const card = document.createElement("article");
            card.className = "glass-card gallery-card";

            const thumbHtml = post.image
                ? `<img src="${post.image}" alt="${escapeHtml(post.title)}">`
                : `<span class="no-image-placeholder">NO PHOTO</span>`;

            const commentHtml = post.comment
                ? escapeHtml(post.comment)
                : `<span data-en="(No comment)">${isEn() ? "(No comment)" : "（コメントなし）"}</span>`;

            card.innerHTML = `
                <div class="card-thumb-box">
                    <span class="type-badge ${badgeClass}" data-en="${enBadge}">${isEn() ? enBadge : jaBadge}</span>
                    ${thumbHtml}
                </div>
                <div class="card-content">
                    <div class="card-meta">
                        <span data-en="📍 ${escapeHtml(spotEn)}">📍 ${escapeHtml(isEn() ? spotEn : post.spot)}</span>
                        <span>${dateStr}</span>
                    </div>
                    <h3 class="card-title">${escapeHtml(post.title)}</h3>
                    <p class="card-excerpt">${commentHtml}</p>
                </div>
            `;

            // カードクリックで詳細モーダルを開く
            card.addEventListener("click", () => openDetailModal(post));
            reviewList.appendChild(card);
        });
    }

    // 詳細モーダルを開く
    function openDetailModal(post) {
        const dateStr = new Date(post.createdAt).toLocaleDateString(isEn() ? "en-US" : "ja-JP");
        const isTravel = post.type === "travel";
        const jaBadge = isTravel ? "⛩️ 札所巡礼記" : "🍜 遍路グルメ";
        const enBadge = isTravel ? "⛩️ Temple Journal" : "🍜 Henro Gourmet";
        const badgeClass = isTravel ? "travel" : "food";
        const spotEn = spotEnMap[post.spot] || post.spot;

        const imgHtml = post.image
            ? `<img src="${post.image}" alt="${escapeHtml(post.title)}" class="detail-img">`
            : "";

        const commentHtml = post.comment
            ? escapeHtml(post.comment)
            : `<span data-en="(No comment)">${isEn() ? "(No comment)" : "（コメントなし）"}</span>`;

        reviewDetail.innerHTML = `
            ${imgHtml}
            <div class="detail-header">
                <span class="type-badge ${badgeClass}" style="position:static;" data-en="${enBadge}">${isEn() ? enBadge : jaBadge}</span>
                <span data-en="📍 ${escapeHtml(spotEn)}">📍 ${escapeHtml(isEn() ? spotEn : post.spot)}</span>
                <span>・ ${dateStr}</span>
            </div>
            <h3 class="detail-title">${escapeHtml(post.title)}</h3>
            <p class="detail-comment">${commentHtml}</p>
            <div class="detail-actions">
                <button type="button" id="modalDeleteBtn" class="btn-delete-modal" data-en="Delete this entry">
                    ${isEn() ? "Delete this entry" : "この記録を削除する"}
                </button>
            </div>
        `;

        document.getElementById("modalDeleteBtn").addEventListener("click", async () => {
            const confirmMsg = isEn() ? "Permanently delete this entry?" : "この記録を完全に削除しますか？";
            if (confirm(confirmMsg)) {
                await PilgrimageDB.deletePost(post.id);
                closeModal();
                renderGallery();
            }
        });

        modal.style.display = "flex";
    }

    function closeModal() {
        modal.style.display = "none";
    }

    closeModalBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    function escapeHtml(str) {
        if (!str) return "";
        return str.replace(/[&<>"']/g, (m) => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "'"
        }[m]));
    }

    renderGallery();
});
