
document.addEventListener("DOMContentLoaded", () => {
    /* =========================================
       0. 言語切り替え（JP / EN）ボタンの自動設置＆制御
       ========================================= */
    const savedLang = localStorage.getItem("shikoku88_lang") || "ja";
    if (savedLang === "en") {
        document.body.classList.add("lang-en");
    }

    const langBtn = document.createElement("button");
    langBtn.type = "button";
    langBtn.id = "langToggleBtn";
    langBtn.className = "lang-toggle-btn ui-element";
    langBtn.setAttribute("aria-label", "言語切り替え / Switch Language");
    langBtn.innerHTML = `
        <span class="lang-opt ${savedLang === "ja" ? "active" : ""}" data-lang="ja">JP</span>
        <span style="opacity:0.35;">/</span>
        <span class="lang-opt ${savedLang === "en" ? "active" : ""}" data-lang="en">EN</span>
    `;
    // ▼ トップページ以外（サブページ）のときだけ位置・高さを調整
    const isTopPage = document.body.classList.contains("top-page");
    if (!isTopPage) {
        langBtn.style.setProperty("margin-right", "10px", "important");
        langBtn.style.setProperty("transform", "translate(-14px, 3px)", "important");
        langBtn.style.setProperty("height", "44px", "important");

        const adjustLangBtnPos = () => {
            if (window.innerWidth <= 600) {
                langBtn.style.setProperty("right", "72px", "important");
                langBtn.style.setProperty("top", "16px", "important");
            } else {
                langBtn.style.setProperty("right", "105px", "important");
                langBtn.style.setProperty("top", "20px", "important");
            }
        };
        adjustLangBtnPos();
        window.addEventListener("resize", adjustLangBtnPos);
    }

    // ▼ サブページ（top-page以外）のとき、画面幅に合わせて確実に隙間を空ける
    if (!document.body.classList.contains("top-page")) {
        const adjustLangBtnPos = () => {
            if (window.innerWidth <= 600) {
                langBtn.style.setProperty("right", "72px", "important");
                langBtn.style.setProperty("top", "16px", "important");
            } else {
                // PC版：ハンバーガーメニューとの間にしっかり隙間を空ける
                langBtn.style.setProperty("right", "105px", "important");
                langBtn.style.setProperty("top", "20px", "important");
            }
        };
        adjustLangBtnPos();
        window.addEventListener("resize", adjustLangBtnPos);
    }
    // .top-right-controls（トップページ等）があればその先頭へ、なければ #menu の左隣へ自動配置
    const topRightControls = document.querySelector(".top-right-controls");
    const menuEl = document.getElementById("menu");

    // ▼ 札所詳細ページ以外でのみ切り替えボタンを配置する
    const path = window.location.pathname.toLowerCase();
    const isDetailPage =
        /\d{2}/.test(path) ||
        document.querySelector(".info-row") !== null ||
        document.querySelector(".temple-en-title") !== null;

    if (!isDetailPage) {
        if (topRightControls) {
            topRightControls.insertBefore(langBtn, topRightControls.firstChild);
        } else if (menuEl && menuEl.parentNode) {
            langBtn.classList.add("standalone-lang-btn");
            menuEl.parentNode.insertBefore(langBtn, menuEl);
        }
    }

    // トップページ用スライドキャプション（日本語 / 英語）
    const captionsJa = [
        {
            time: "黎明 ― 発心の道場",
            phrase: "朝霧のなか、祈りの一歩を踏み出す。"
        },
        {
            time: "晴天 ― 修行の道場",
            phrase: "海と山を越え、ただ無心に歩みを進める。"
        },
        {
            time: "黄昏 ― 菩提の道場",
            phrase: "茜色の空に包まれ、心の迷いが静かにほどける。"
        },
        {
            time: "紅蓮 ― 結願への道",
            phrase: "燃える夕映えに照らされ、祈りの旅路が深く刻まれる。"
        },
        {
            time: "宵闇 ― 涅槃の道場",
            phrase: "星影と静寂のなか、同行二人の感謝を知る。"
        }
    ];

    const captionsEn = [
        {
            time: "Dawn — Dojo of Awakening (Tokushima)",
            phrase: "Stepping forward in prayer through the morning mist."
        },
        {
            time: "Clear Sky — Dojo of Ascetic Training (Kochi)",
            phrase: "Crossing seas and mountains with a single, quiet mind."
        },
        {
            time: "Dusk — Dojo of Enlightenment (Ehime)",
            phrase: "Wrapped in crimson skies, worldly doubts gently unravel."
        },
        {
            time: "Crimson Glow — Path to Fulfillment",
            phrase: "Lit by the burning sunset, the journey of prayer is etched within."
        },
        {
            time: "Nightfall — Dojo of Nirvana (Kagawa)",
            phrase: "Under starlight and stillness, realizing gratitude for Dogyo Ninin."
        }
    ];

    let currentIndex = 0;

    function updateCaptions(lang) {
        const captionTime = document.getElementById("captionTime");
        const captionPhrase = document.getElementById("captionPhrase");
        const list = lang === "en" ? captionsEn : captionsJa;
        if (captionTime && captionPhrase && list[currentIndex]) {
            captionTime.textContent = list[currentIndex].time;
            captionPhrase.textContent = list[currentIndex].phrase;

            // 英語モードのときだけ 'is-en' クラスを付与（日本語に戻したら削除）
            const isEn = lang === "en";
            captionTime.classList.toggle("is-en", isEn);
            captionPhrase.classList.toggle("is-en", isEn);
            if (captionTime.parentElement) {
                captionTime.parentElement.classList.toggle("is-en", isEn);
            }
        }
    }

    // data-en 属性を持つ要素を一括で日英切り替えする共通関数
    function applyDataEn(lang) {
        document.querySelectorAll("[data-en]").forEach((el) => {
            if (!el.dataset.ja) {
                el.dataset.ja = el.innerHTML;
            }
            el.innerHTML = lang === "en" ? el.dataset.en : el.dataset.ja;
        });

        document.querySelectorAll("[data-en-placeholder]").forEach((el) => {
            if (!el.dataset.jaPlaceholder) {
                el.dataset.jaPlaceholder = el.placeholder;
            }
            el.placeholder = lang === "en" ? el.dataset.enPlaceholder : el.dataset.jaPlaceholder;
        });
        document.documentElement.lang = lang;
    }
    window.applyDataEn = applyDataEn;


    langBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isEn = document.body.classList.toggle("lang-en");
        const currentLang = isEn ? "en" : "ja";
        localStorage.setItem("shikoku88_lang", currentLang);

        langBtn.querySelectorAll(".lang-opt").forEach((el) => {
            el.classList.toggle("active", el.dataset.lang === currentLang);
        });

        updateCaptions(currentLang);
        applyDataEn(currentLang); // ★ボタンを押した時にも実行

    });
    // ▼ これを追加！ページを開いた（移動した）瞬間に保存済みの言語を即座に反映
    updateCaptions(savedLang);
    applyDataEn(savedLang);
    /* =========================================
       1. ハンバーガーメニューの開閉
       ========================================= */
    const menuBtn = document.getElementById("menu");
    const menuNav = document.querySelector(".menu-links");

    if (menuBtn && menuNav) {
        menuBtn.addEventListener("click", () => {
            menuBtn.classList.toggle("open");
            menuNav.classList.toggle("open");
        });

        document.addEventListener("click", (e) => {
            if (!menuBtn.contains(e.target) && !menuNav.contains(e.target)) {
                menuBtn.classList.remove("open");
                menuNav.classList.remove("open");
            }
        });
    }

    /* =========================================
       2. 観賞モード（UI完全非表示 ＋ 画面クリックで復帰）
       ========================================= */
    const viewModeBtn = document.getElementById("viewModeBtn");

    if (viewModeBtn) {
        viewModeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            document.body.classList.add("view-mode");

            if (menuBtn && menuNav) {
                menuBtn.classList.remove("open");
                menuNav.classList.remove("open");
            }
        });

        document.addEventListener("click", (e) => {
            if (document.body.classList.contains("view-mode")) {
                if (e.target.classList.contains("dot")) return;
                document.body.classList.remove("view-mode");
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && document.body.classList.contains("view-mode")) {
                document.body.classList.remove("view-mode");
            }
        });
    }
    /* =========================================
       3. フルスクリーンスライドショー ＋ 言葉の連動制御
       ========================================= */
    const slides = document.querySelectorAll(".bg-slideshow .slide");
    const dots = document.querySelectorAll(".slide-indicators .dot");
    const slideCaption = document.getElementById("slideCaption");
    const captionTime = document.getElementById("captionTime");
    const captionPhrase = document.getElementById("captionPhrase");

    const intervalTime = 6000;
    let slideTimer;

    if (slides.length > 0) {
        updateCaptions(savedLang);

        function showSlide(index) {
            slides[currentIndex].classList.remove("active");
            if (dots[currentIndex]) dots[currentIndex].classList.remove("active");

            currentIndex = (index + slides.length) % slides.length;

            slides[currentIndex].classList.add("active");
            if (dots[currentIndex]) dots[currentIndex].classList.add("active");

            const activeLang = document.body.classList.contains("lang-en") ? "en" : "ja";
            const list = activeLang === "en" ? captionsEn : captionsJa;

            if (slideCaption && list[currentIndex]) {
                slideCaption.classList.add("fade-out");
                setTimeout(() => {
                    captionTime.textContent = list[currentIndex].time;
                    captionPhrase.textContent = list[currentIndex].phrase;
                    slideCaption.classList.remove("fade-out");
                }, 600);
            }
        }

        function startAutoSlide() {
            slideTimer = setInterval(() => {
                showSlide(currentIndex + 1);
            }, intervalTime);
        }

        dots.forEach((dot) => {
            dot.addEventListener("click", (e) => {
                clearInterval(slideTimer);
                const targetIndex = parseInt(e.target.dataset.index, 10);
                showSlide(targetIndex);
                startAutoSlide();
            });
        });

        startAutoSlide();
    }
});

/* =========================================
   四国遍路 投稿データ共通管理（IndexedDB）
   food（グルメ）と travel（札所感想）を統合保存
   ========================================= */
const PilgrimageDB = (() => {
    const DB_NAME = "ShikokuPilgrimageDB";
    const DB_VERSION = 1;
    const STORE_NAME = "posts";

    function openDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);
            request.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    const store = db.createObjectStore(STORE_NAME, { keyPath: "id", autoIncrement: true });
                    store.createIndex("type", "type", { unique: false });
                    store.createIndex("createdAt", "createdAt", { unique: false });
                }
            };
            request.onsuccess = (e) => resolve(e.target.result);
            request.onerror = (e) => reject(e.target.error);
        });
    }

    async function addPost(postData) {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readwrite");
            const store = tx.objectStore(STORE_NAME);
            const record = {
                ...postData,
                createdAt: new Date().toISOString()
            };
            const req = store.add(record);
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    }

    async function getPosts(type = null) {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readonly");
            const store = tx.objectStore(STORE_NAME);
            const req = store.getAll();
            req.onsuccess = () => {
                let results = req.result || [];
                if (type) {
                    results = results.filter((item) => item.type === type);
                }
                results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                resolve(results);
            };
            req.onerror = () => reject(req.error);
        });
    }

    async function deletePost(id) {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readwrite");
            const store = tx.objectStore(STORE_NAME);
            const req = store.delete(id);
            req.onsuccess = () => resolve();
            req.onerror = () => reject(req.error);
        });
    }

    function compressImage(file, maxWidth = 1000, quality = 0.8) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (event) => {
                const img = new Image();
                img.onload = () => {
                    let width = img.width;
                    let height = img.height;
                    if (width > maxWidth) {
                        height = Math.round((height * maxWidth) / width);
                        width = maxWidth;
                    }
                    const canvas = document.createElement("canvas");
                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext("2d");
                    ctx.drawImage(img, 0, 0, width, height);
                    resolve(canvas.toDataURL("image/jpeg", quality));
                };
                img.onerror = reject;
                img.src = event.target.result;
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    return { addPost, getPosts, deletePost, compressImage };
})();

// Service Worker の登録
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        const swPath = window.location.pathname.includes('/pages/')
            ? (window.location.pathname.split('/pages/')[1].includes('/') ? '../../service-worker.js' : '../service-worker.js')
            : './service-worker.js';

        navigator.serviceWorker.register(swPath)
            .catch((err) => console.error('ServiceWorker registration failed:', err));
    });
}
