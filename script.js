//---------------------------------------
// 1. 背景音乐控制
//---------------------------------------
const bgm = document.getElementById("bgm");
const musicBtn = document.getElementById("musicBtn");

// 尝试自动播放
bgm.play().then(() => {
    musicBtn.style.display = "none";
}).catch(() => {
    musicBtn.style.display = "block"; // 若自动播放失败，显示按钮
});

// 点击按钮手动播放
musicBtn.addEventListener("click", () => {
    bgm.play();
    musicBtn.style.display = "none";
});


//---------------------------------------
// 2. 礼物盒子彩带效果（你的原彩带）
----------------------------------------
document.getElementById('giftBox').addEventListener('click', function() {
    var ribbons = document.getElementById('ribbons');
    ribbons.style.display = 'block';

    ribbons.innerHTML = '';
    for (let i = 0; i < 20; i++) {
        let ribbon = document.createElement('span');
        ribbon.style.animationDelay = `${Math.random() * 0.5}s`;
        let x = (Math.random() - 0.5) * 400;
        let y = (Math.random() - 0.5) * 300;

        ribbon.style.setProperty('--x', `${x}px`);
        ribbon.style.setProperty('--y', `${y}px`);
        ribbons.appendChild(ribbon);
    }

    setTimeout(() => ribbons.style.display = 'none', 5000);
});


//---------------------------------------
// 3. 随机彩带雨（更丰富 confetti）
//---------------------------------------
function startConfetti() {
    const colors = ["#ff6b6b", "#f7d794", "#f8a5c2", "#778beb", "#e77f67"];
    for (let i = 0; i < 80; i++) {
        let conf = document.createElement("div");
        conf.className = "confetti-piece";
        conf.style.left = Math.random() * 100 + "vw";
        conf.style.background = colors[Math.floor(Math.random() * colors.length)];
        conf.style.animationDelay = Math.random() * 3 + "s";
        document.body.appendChild(conf);

        setTimeout(() => conf.remove(), 6000);
    }
}

setTimeout(startConfetti, 800); // 自动启动


//---------------------------------------
// 4. 花瓣飘落效果
//---------------------------------------
function createPetal() {
    const petal = document.createElement("span");
    petal.className = "petal";

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = 4 + Math.random() * 3 + "s";

    document.getElementById("petals").appendChild(petal);

    setTimeout(() => petal.remove(), 8000);
}

setInterval(createPetal, 300);


//---------------------------------------
// 5. 显示祝福语 & 信件动画
//---------------------------------------
setTimeout(() => {
    document.getElementById('message').style.display = 'block';
}, 1000);

setTimeout(() => {
    document.getElementById('letter').style.display = 'block';
}, 1500);
