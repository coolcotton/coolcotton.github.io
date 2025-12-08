// 礼物盒子点击事件
document.getElementById('giftBox').addEventListener('click', function() {
    var ribbons = document.getElementById('ribbons');
    ribbons.style.display = 'block';  // 显示彩带容器

    // 清除之前的彩带
    ribbons.innerHTML = '';

    // 动态生成彩带
    for (let i = 0; i < 20; i++) {
        let ribbon = document.createElement('span');
        ribbon.style.animationDelay = `${Math.random() * 0.5}s`; // 每根彩带的动画延迟
        let x = (Math.random() - 0.5) * 400; // 水平随机偏移
        let y = (Math.random() - 0.5) * 300; // 垂直随机偏移

        // 设置 CSS 变量用于每个彩带的位置
        ribbon.style.setProperty('--x', `${x}px`);
        ribbon.style.setProperty('--y', `${y}px`);

        ribbons.appendChild(ribbon);
    }

    // 5秒后隐藏彩带
    setTimeout(function() {
        ribbons.style.display = 'none';
    }, 5000);
});

// 显示祝福语
setTimeout(function() {
    document.getElementById('message').style.display = 'block';
}, 1000);

// 显示手写信
setTimeout(function() {
    document.getElementById('letter').style.display = 'block';
}, 1500);

