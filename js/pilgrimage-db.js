/**
 * 四国遍路 巡礼記・グルメ共通データベース（IndexedDB）
 */
window.PilgrimageDB = window.PilgrimageDB || (() => {
    const DB_NAME = "Shikoku88PilgrimageDB";
    const DB_VERSION = 1;
    const STORE_NAME = "posts";


    // IndexedDBを開く
    function openDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);

            request.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    const store = db.createObjectStore(STORE_NAME, {
                        keyPath: "id",
                        autoIncrement: true
                    });
                    store.createIndex("type", "type", { unique: false });
                    store.createIndex("createdAt", "createdAt", { unique: false });
                }
            };

            request.onsuccess = (e) => resolve(e.target.result);
            request.onerror = (e) => reject(e.target.error);
        });
    }

    // 画像を圧縮してBase64文字列にする（スマホの高画質写真でも容量を抑える）
    function compressImage(file, maxWidth = 1000, quality = 0.78) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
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
                img.onerror = (err) => reject(err);
                img.src = e.target.result;
            };
            reader.onerror = (err) => reject(err);
            reader.readAsDataURL(file);
        });
    }

    // 投稿を保存する
    async function addPost(postData) {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readwrite");
            const store = tx.objectStore(STORE_NAME);
            const record = {
                ...postData,
                createdAt: new Date().toISOString()
            };
            const request = store.add(record);
            request.onsuccess = () => resolve(request.result);
            request.onerror = (e) => reject(e.target.error);
        });
    }

    // 投稿一覧を取得する（type指定があれば絞り込み、新しい順に並べる）
    async function getPosts(type = null) {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readonly");
            const store = tx.objectStore(STORE_NAME);
            const request = store.getAll();

            request.onsuccess = () => {
                let results = request.result || [];
                if (type && type !== "all") {
                    results = results.filter((item) => item.type === type);
                }
                // 新しい投稿が上に来るように降順ソート
                results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                resolve(results);
            };
            request.onerror = (e) => reject(e.target.error);
        });
    }

    // 投稿を削除する
    async function deletePost(id) {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readwrite");
            const store = tx.objectStore(STORE_NAME);
            const request = store.delete(Number(id));
            request.onsuccess = () => resolve();
            request.onerror = (e) => reject(e.target.error);
        });
    }

    return {
        compressImage,
        addPost,
        getPosts,
        deletePost
    };
})();
