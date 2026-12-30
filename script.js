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

// 隨機洗牌函式
function shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// 開始／重新開始遊戲
function startGame() {
    if (characters.length < 2) {
        alert("請至少在 script.js 中放入 2 個角色！");
        return;
    }

    currentPool = shuffle(characters);
    nextRoundPool = [];
    roundNumber = 1;

    document.getElementById("battle-area").classList.remove("hidden");
    document.getElementById("result-area").classList.add("hidden");
    document.getElementById("status-text").textContent = "點擊你更喜歡的角色！";

    loadNextMatch();
}

// 載入下一場對決
function loadNextMatch() {
    // 如果本回合只剩 1 人或 0 人，進行結算或換下一回合
    if (currentPool.length < 2) {
        // 如果本回合還有 1 人輪空，直接晉級
        if (currentPool.length === 1) {
            nextRoundPool.push(currentPool.pop());
        }

        // 如果晉級名單只剩 1 人，代表選出冠軍了！
        if (nextRoundPool.length === 1) {
            showWinner(nextRoundPool[0]);
            return;
        }

        // 否則進入下一回合
        currentPool = shuffle(nextRoundPool);
        nextRoundPool = [];
        roundNumber++;
    }

    // 從池子抽出兩位角色
    currentPair = [currentPool.pop(), currentPool.pop()];

    // 更新畫面
    document.getElementById("img-left").src = currentPair[0].image;
    document.getElementById("name-left").textContent = currentPair[0].name;

    document.getElementById("img-right").src = currentPair[1].image;
    document.getElementById("name-right").textContent = currentPair[1].name;

    // 更新進度資訊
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

// 網頁載入完成後自動開始
window.addEventListener("DOMContentLoaded", startGame);