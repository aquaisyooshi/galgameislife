// ==========================================
// 在這裡修改你的角色清單與圖片路徑
// 圖片請放在同資料夾下的 images 資料夾內
// ==========================================
const characters = [
    { name: "和泉妃愛(常軌脫離creative)", image: "images/char01" },
    { name: "龍閒天梨(常軌脫離creative)", image: "images/char02" },
    { name: "常磐華乃(常軌脫離creative)", image: "images/char03" },
    { name: "錦明日海(常軌脫離creative)", image: "images/char04.jpg" },
    { name: "鎌倉詩櫻(常軌脫離creative)", image: "images/char05" },
    { name: "倉科明日香(蒼之彼方四重奏)", image: "images/char06.jpg" },
    { name: "有坂真白(蒼之彼方四重奏)", image: "images/char07.jpg" },
    { name: "鳶澤美咲(蒼之彼方四重奏)", image: "images/char08.png" },
    { name: "市之瀨莉佳(蒼之彼方四重奏)", image: "images/char09.png" },
    { name: "青柳窗果(蒼之彼方四重奏)", image: "images/char10.png" },
    { name: "乾沙希(蒼之彼方四重奏)", image: "images/char11.png" },
    { name: "聖莉莉子(常軌脫離creative)", image: "images/char12.jpg" },
    { name: "安潔莉娜(純白交響曲)", image: "images/char13.png" },
    { name: "瓜生櫻乃(純白交響曲)", image: "images/char14.png" },
    { name: "天羽美羽(純白交響曲)", image: "images/char15.png" },
    { name: "瀨名愛理(純白交響曲)", image: "images/char16.png" },
    { name: "乾紗凪(純白交響曲)", image: "images/char17.png" },
    { name: "櫻小路露娜(近月少女的禮儀)", image: "images/char18.png" },
    { name: "小倉朝日(近月少女的禮儀)", image: "images/char19.png" },
    { name: "花之宮瑞穗(近月少女的禮儀)", image: "images/char20.png" },
    { name: "尤希爾(近月少女的禮儀)", image: "images/char21.png" },
    { name: "柳之瀨湊(近月少女的禮儀)", image: "images/char22.png" },
    { name: "叢雨(千戀萬花)", image: "images/char23" },
    { name: "朝武芳乃(千戀萬花)", image: "images/char24.png" },
    { name: "常陸茉子(千戀萬花)", image: "images/char25" },
    { name: "蕾娜(千戀萬花)", image: "images/char26.png" },
    { name: "鞍馬小春(千戀萬花)", image: "images/char27" },
    { name: "綾地寧寧(魔女的夜宴)", image: "images/char28.png" },
    { name: "因幡巡(魔女的夜宴)", image: "images/char29.png" },
    { name: "椎葉紬(魔女的夜宴)", image: "images/char30.jpg" },
    { name: "戶隱憧子(魔女的夜宴)", image: "images/char31.jpg" },
    { name: "假屋和奏(魔女的夜宴)", image: "images/char32.jpg" }

    // 想新增更多角色，照上面格式複製貼上即可，記得加逗號！
];


let currentPool = [];   // 本回合等待上場的角色
let nextRoundPool = []; // 晉級下一回合的角色
let currentPair = [];   // 目前畫面上正在 PK 的兩位角色
let roundNumber = 1;
let selectedSize = 0;   // 使用者選擇的幾強（0 代表全部）

// 隨機洗牌函式
function shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// 顯示選擇幾強的畫面
function showSetup() {
    document.getElementById("setup-area").classList.remove("hidden");
    document.getElementById("battle-area").classList.add("hidden");
    document.getElementById("result-area").classList.add("hidden");
    document.getElementById("progress-info").classList.add("hidden");
    document.getElementById("status-text").textContent = "請選擇這場對決要取幾強！";

    const total = characters.length;
    document.getElementById("total-count-text").textContent = `目前共有 ${total} 位角色`;

    const optionsContainer = document.getElementById("bracket-options");
    optionsContainer.innerHTML = "";

    // 常見賽制選項（你可以自己增減數字，例如加上 64）
    const sizes = [4, 8, 16, 32];

    sizes.forEach((size) => {
        const btn = document.createElement("button");
        btn.className = "bracket-btn";
        btn.textContent = `${size} 強`;
        btn.disabled = total < size;
        btn.onclick = () => startGame(size);
        optionsContainer.appendChild(btn);
    });

    // 永遠提供「全部角色」選項
    const allBtn = document.createElement("button");
    allBtn.className = "bracket-btn";
    allBtn.textContent = `全部 (${total} 人)`;
    allBtn.disabled = total < 2;
    allBtn.onclick = () => startGame(total);
    optionsContainer.appendChild(allBtn);
}

// 開始／重新開始遊戲
function startGame(size) {
    if (characters.length < 2) {
        alert("請至少在 script.js 中放入 2 個角色！");
        return;
    }

    selectedSize = size || characters.length;

    // 先洗牌，再取出對應數量（例如 8 強就隨機抽 8 個）
    currentPool = shuffle(characters).slice(0, selectedSize);
    nextRoundPool = [];
    roundNumber = 1;

    document.getElementById("setup-area").classList.add("hidden");
    document.getElementById("battle-area").classList.remove("hidden");
    document.getElementById("result-area").classList.add("hidden");
    document.getElementById("progress-info").classList.remove("hidden");
    document.getElementById("status-text").textContent = "點擊你更喜歡的角色！";

    loadNextMatch();
}

// 載入下一場對決
function loadNextMatch() {
    if (currentPool.length < 2) {
        if (currentPool.length === 1) {
            nextRoundPool.push(currentPool.pop());
        }

        if (nextRoundPool.length === 1) {
            showWinner(nextRoundPool[0]);
            return;
        }

        currentPool = shuffle(nextRoundPool);
        nextRoundPool = [];
        roundNumber++;
    }

    currentPair = [currentPool.pop(), currentPool.pop()];

    document.getElementById("img-left").src = currentPair[0].image;
    document.getElementById("name-left").textContent = currentPair[0].name;

    document.getElementById("img-right").src = currentPair[1].image;
    document.getElementById("name-right").textContent = currentPair[1].name;

    const totalRemaining = currentPool.length + nextRoundPool.length + 2;
    document.getElementById("round-info").textContent = `第 ${roundNumber} 回合`;
    document.getElementById("remaining-info").textContent = `剩餘角色：${totalRemaining}`;
}

// 玩家選擇角色 (0 = 左邊, 1 = 右邊)
function chooseCharacter(index) {
    const winner = currentPair[index];
    nextRoundPool.push(winner);
    loadNextMatch();
}

// 顯示最終冠軍
function showWinner(champion) {
    document.getElementById("battle-area").classList.add("hidden");
    document.getElementById("result-area").classList.remove("hidden");

    document.getElementById("winner-img").src = champion.image;
    document.getElementById("winner-name").textContent = champion.name;
    document.getElementById("status-text").textContent = "對決結束！";
    document.getElementById("remaining-info").textContent = "剩餘角色：1";
}

// 網頁載入完成後先顯示選擇幾強畫面
window.addEventListener("DOMContentLoaded", showSetup);
