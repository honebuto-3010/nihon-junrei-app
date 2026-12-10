document.addEventListener("DOMContentLoaded", () => {
    const temples = [
        // 徳島県（1〜23番）
        { num: 1, pref: "tokushima", name: "霊山寺", en: "Ryozen-ji" },
        { num: 2, pref: "tokushima", name: "極楽寺", en: "Gokuraku-ji" },
        { num: 3, pref: "tokushima", name: "金泉寺", en: "Konsen-ji" },
        { num: 4, pref: "tokushima", name: "大日寺", en: "Dainichi-ji" },
        { num: 5, pref: "tokushima", name: "地蔵寺", en: "Jizo-ji" },
        { num: 6, pref: "tokushima", name: "安楽寺", en: "Anraku-ji" },
        { num: 7, pref: "tokushima", name: "十楽寺", en: "Juraku-ji" },
        { num: 8, pref: "tokushima", name: "熊谷寺", en: "Kumadani-ji" },
        { num: 9, pref: "tokushima", name: "法輪寺", en: "Horin-ji" },
        { num: 10, pref: "tokushima", name: "切幡寺", en: "Kirihata-ji" },
        { num: 11, pref: "tokushima", name: "藤井寺", en: "Fujii-dera" },
        { num: 12, pref: "tokushima", name: "焼山寺", en: "Shosan-ji" },
        { num: 13, pref: "tokushima", name: "大日寺", en: "Dainichi-ji" },
        { num: 14, pref: "tokushima", name: "常楽寺", en: "Joraku-ji" },
        { num: 15, pref: "tokushima", name: "国分寺", en: "Kokubun-ji" },
        { num: 16, pref: "tokushima", name: "観音寺", en: "Kannon-ji" },
        { num: 17, pref: "tokushima", name: "井戸寺", en: "Ido-ji" },
        { num: 18, pref: "tokushima", name: "恩山寺", en: "Onzan-ji" },
        { num: 19, pref: "tokushima", name: "立江寺", en: "Tatsue-ji" },
        { num: 20, pref: "tokushima", name: "鶴林寺", en: "Kakurin-ji" },
        { num: 21, pref: "tokushima", name: "太龍寺", en: "Tairyu-ji" },
        { num: 22, pref: "tokushima", name: "平等寺", en: "Byodo-ji" },
        { num: 23, pref: "tokushima", name: "薬王寺", en: "Yakuo-ji" },

        // 高知県（24〜39番）
        { num: 24, pref: "kochi", name: "最御崎寺", en: "Hotsumisaki-ji" },
        { num: 25, pref: "kochi", name: "津照寺", en: "Shinsho-ji" },
        { num: 26, pref: "kochi", name: "金剛頂寺", en: "Kongocho-ji" },
        { num: 27, pref: "kochi", name: "神峯寺", en: "Konomine-ji" },
        { num: 28, pref: "kochi", name: "大日寺", en: "Dainichi-ji" },
        { num: 29, pref: "kochi", name: "国分寺", en: "Kokubun-ji" },
        { num: 30, pref: "kochi", name: "善楽寺", en: "Zenraku-ji" },
        { num: 31, pref: "kochi", name: "竹林寺", en: "Chikurin-ji" },
        { num: 32, pref: "kochi", name: "禅師峰寺", en: "Zenjibu-ji" },
        { num: 33, pref: "kochi", name: "雪蹊寺", en: "Sekkei-ji" },
        { num: 34, pref: "kochi", name: "種間寺", en: "Tanema-ji" },
        { num: 35, pref: "kochi", name: "清瀧寺", en: "Kiyotaki-ji" },
        { num: 36, pref: "kochi", name: "青龍寺", en: "Shoryu-ji" },
        { num: 37, pref: "kochi", name: "岩本寺", en: "Iwamoto-ji" },
        { num: 38, pref: "kochi", name: "金剛福寺", en: "Kongofuku-ji" },
        { num: 39, pref: "kochi", name: "延光寺", en: "Enko-ji" },

        // 愛媛県（40〜65番）
        { num: 40, pref: "ehime", name: "観自在寺", en: "Kanjizai-ji" },
        { num: 41, pref: "ehime", name: "龍光寺", en: "Ryuko-ji" },
        { num: 42, pref: "ehime", name: "仏木寺", en: "Butsumoku-ji" },
        { num: 43, pref: "ehime", name: "明石寺", en: "Meiseki-ji" },
        { num: 44, pref: "ehime", name: "大寶寺", en: "Daiho-ji" },
        { num: 45, pref: "ehime", name: "岩屋寺", en: "Iwaya-ji" },
        { num: 46, pref: "ehime", name: "浄瑠璃寺", en: "Joruri-ji" },
        { num: 47, pref: "ehime", name: "八坂寺", en: "Yasaka-ji" },
        { num: 48, pref: "ehime", name: "西林寺", en: "Sairin-ji" },
        { num: 49, pref: "ehime", name: "浄土寺", en: "Jodo-ji" },
        { num: 50, pref: "ehime", name: "繁多寺", en: "Hanta-ji" },
        { num: 51, pref: "ehime", name: "石手寺", en: "Ishite-ji" },
        { num: 52, pref: "ehime", name: "太山寺", en: "Taisan-ji" },
        { num: 53, pref: "ehime", name: "圓明寺", en: "Enmyo-ji" },
        { num: 54, pref: "ehime", name: "延命寺", en: "Enmei-ji" },
        { num: 55, pref: "ehime", name: "南光坊", en: "Nankobo" },
        { num: 56, pref: "ehime", name: "泰山寺", en: "Taisan-ji" },
        { num: 57, pref: "ehime", name: "栄福寺", en: "Eifuku-ji" },
        { num: 58, pref: "ehime", name: "仙遊寺", en: "Senyu-ji" },
        { num: 59, pref: "ehime", name: "国分寺", en: "Kokubun-ji" },
        { num: 60, pref: "ehime", name: "横峰寺", en: "Yokomine-ji" },
        { num: 61, pref: "ehime", name: "香園寺", en: "Koon-ji" },
        { num: 62, pref: "ehime", name: "宝寿寺", en: "Hoju-ji" },
        { num: 63, pref: "ehime", name: "吉祥寺", en: "Kichijo-ji" },
        { num: 64, pref: "ehime", name: "前神寺", en: "Maegami-ji" },
        { num: 65, pref: "ehime", name: "三角寺", en: "Sankaku-ji" },

        // 香川県（66〜88番）
        { num: 66, pref: "kagawa", name: "雲辺寺", en: "Unpen-ji" },
        { num: 67, pref: "kagawa", name: "大興寺", en: "Daiko-ji" },
        { num: 68, pref: "kagawa", name: "神恵院", en: "Jinne-in" },
        { num: 69, pref: "kagawa", name: "観音寺", en: "Kannon-ji" },
        { num: 70, pref: "kagawa", name: "本山寺", en: "Motoyama-ji" },
        { num: 71, pref: "kagawa", name: "弥谷寺", en: "Iyadani-ji" },
        { num: 72, pref: "kagawa", name: "曼荼羅寺", en: "Mandara-ji" },
        { num: 73, pref: "kagawa", name: "出釈迦寺", en: "Shusshaka-ji" },
        { num: 74, pref: "kagawa", name: "甲山寺", en: "Koyama-ji" },
        { num: 75, pref: "kagawa", name: "善通寺", en: "Zentsu-ji" },
        { num: 76, pref: "kagawa", name: "金倉寺", en: "Konzou-ji" },
        { num: 77, pref: "kagawa", name: "道隆寺", en: "Doryu-ji" },
        { num: 78, pref: "kagawa", name: "郷照寺", en: "Gosho-ji" },
        { num: 79, pref: "kagawa", name: "天皇寺", en: "Tenno-ji" },
        { num: 80, pref: "kagawa", name: "国分寺", en: "Kokubun-ji" },
        { num: 81, pref: "kagawa", name: "白峯寺", en: "Shiromine-ji" },
        { num: 82, pref: "kagawa", name: "根香寺", en: "Negoro-ji" },
        { num: 83, pref: "kagawa", name: "一宮寺", en: "Ichinomiya-ji" },
        { num: 84, pref: "kagawa", name: "屋島寺", en: "Yashima-ji" },
        { num: 85, pref: "kagawa", name: "八栗寺", en: "Yakuri-ji" },
        { num: 86, pref: "kagawa", name: "志度寺", en: "Shido-ji" },
        { num: 87, pref: "kagawa", name: "長尾寺", en: "Nagao-ji" },
        { num: 88, pref: "kagawa", name: "大窪寺", en: "Okubo-ji" }
    ];

    const grid = document.getElementById("templeGrid");
    const tabs = document.querySelectorAll(".pref-tab");
    const searchInput = document.getElementById("templeSearch");

    let currentPref = "all";
    let searchQuery = "";

    // 数字を漢数字の縦書き用表記に変換（例: 1 -> 一番札所, 23 -> 二三番札所）
    function toKanjiNumber(num) {
        const kanjiDigits = ["〇", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
        return String(num)
            .split("")
            .map((d) => kanjiDigits[parseInt(d, 10)])
            .join("") + "番札所";
    }

    function renderTemples() {
        grid.innerHTML = "";

         const filtered = temples.filter((t) => {
            const matchPref = currentPref === "all" || t.pref === currentPref;
            // 全角英数字を半角に変換し、前後の空白を削除・小文字化
            const q = searchQuery
                .replace(/[！-～]/g, (s) => String.fromCharCode(s.charCodeAt(0) - 0xFEE0))
                .trim()
                .toLowerCase();

            const numStr = String(t.num);          // "1"
            const numPad = numStr.padStart(2, "0"); // "01"

            const matchQuery =
                !q ||
                t.name.includes(q) ||
                t.en.toLowerCase().includes(q) ||
                numStr === q ||
                numPad === q ||
                `${numStr}番`.includes(q) ||
                `${numPad}番`.includes(q);
            return matchPref && matchQuery;
        });


        if (filtered.length === 0) {
            grid.innerHTML = `<div class="no-result">該当する札所が見つかりませんでした。</div>`;
            return;
        }

        filtered.forEach((t) => {
            const numPad = String(t.num).padStart(2, "0");
            const linkHref = `${t.pref}/${numPad}.html`;
            const kanjiNum = toKanjiNumber(t.num);
            const nameClass = t.name.length >= 4 ? "goshuin-left long-name" : "goshuin-left";

            const card = document.createElement("a");
            card.href = linkHref;
            card.className = "temple-wrapper";

            card.innerHTML = `
                <div class="temple-icon">
                    <div class="goshuin-label">
                        <div class="${nameClass}">${t.name}</div>
                        <div class="goshuin-right">${kanjiNum}</div>
                    </div>
                </div>
                <div class="temple-en">
                    <div class="temple-en-name">${t.en}</div>
                    <div class="temple-en-number">Temple No.${t.num}</div>
                </div>
            `;

            grid.appendChild(card);
        });
    }

    // 県別タブ切り替え
    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            tabs.forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");
            currentPref = tab.dataset.pref;
            renderTemples();
        });
    });

    // 検索入力イベント
    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value.trim();
        renderTemples();
    });

    // 初回描画
    renderTemples();
});