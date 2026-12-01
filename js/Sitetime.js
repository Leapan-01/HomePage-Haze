(function () {
    'use strict';
    // 绝对时间戳计算
    const startTime = Date.parse(window.$config.footer.startDate || '2024-02-22T23:43:41+08:00');
    const uptime = document.getElementById('uptime');

    function updateUptime() {
        const elapsed = Date.now() - startTime;
        const seconds = Math.floor(elapsed / 1000) % 60;
        const minutes = Math.floor(elapsed / 60000) % 60;
        const hours = Math.floor(elapsed / 3600000) % 24;
        const days = Math.floor(elapsed / 86400000);

        uptime.textContent = `本站已稳定运行 ${days} 天 ${hours} 小时 ${minutes} 分钟 ${seconds} 秒`;
    }

    updateUptime();
    setInterval(updateUptime, 1000);
})();
