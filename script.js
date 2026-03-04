const networkParams = CONFIG.NETWORK_PARAMS;
let autoInterval = null;
let meterValue = 15420.0; //стартове значення лічильника
let voltageChart; //змінна для графіка

//ініціалізація графіка
function initChart() {
    const ctx = document.getElementById('voltageChart').getContext('2d');
    
    //налаштування теми Chart.js для темного фону
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.borderColor = '#334155';

    voltageChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [], //час оновлення
            datasets: [
                { label: 'Фаза А (кВ)', borderColor: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.1)', data: [], tension: 0.4, fill: true },
                { label: 'Фаза В (кВ)', borderColor: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.1)', data: [], tension: 0.4, fill: true },
                { label: 'Фаза С (кВ)', borderColor: '#38bdf8', backgroundColor: 'rgba(56, 189, 248, 0.1)', data: [], tension: 0.4, fill: true }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { y: { min: 8.5, max: 11.5 } }, //межі графіка для напруги
            animation: { duration: 400 }
        }
    });
}

function createCards() {//створення карток
    const dashboard = document.getElementById('dashboard');
    dashboard.innerHTML = '';
    networkParams.forEach(param => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <span id="dot-${param.id}" class="status-indicator"></span>
            <h3>${param.name}</h3>
            <div id="val-${param.id}" class="value">--</div>
            <div class="unit">${param.unit || ''}</div>
        `;
        dashboard.appendChild(card);
    });
}

function updateData() {//оновлення інформації
    const nowTime = new Date().toLocaleTimeString();
    let vA, vB, vC; //для графіка

    networkParams.forEach(param => {
        const valElement = document.getElementById(`val-${param.id}`);
        const dotElement = document.getElementById(`dot-${param.id}`);
        
        dotElement.className = 'status-indicator'; //скидання кольорів

        if (param.isStatus) {
            const isOk = Math.random() > 0.05; //95% шанс що увімкнено
            valElement.innerText = isOk ? 'УВІМК' : 'ВИМК';
            valElement.style.color = isOk ? 'var(--status-ok)' : 'var(--status-crit)';
            dotElement.classList.add(isOk ? 'status-ok' : 'status-crit');
        } 
        else if (param.isCounter) {
            meterValue += (Math.random() * 2);
            valElement.innerText = meterValue.toFixed(1);
            valElement.style.color = 'white';
            dotElement.classList.add('status-ok');
        } 
        else {
            const randomVal = parseFloat((Math.random() * (param.max - param.min) + param.min).toFixed(2));
            valElement.innerText = randomVal;

            //зберігаємо значення напруги для графіка
            if (param.id === 'u_a') vA = randomVal;
            if (param.id === 'u_b') vB = randomVal;
            if (param.id === 'u_c') vC = randomVal;

            //логіка світлодіодів
            if (randomVal >= param.normMin && randomVal <= param.normMax) {
                dotElement.classList.add('status-ok');
                valElement.style.color = 'var(--text-main)';
            } else if (randomVal < param.min || randomVal > param.max) {
                dotElement.classList.add('status-crit');
                valElement.style.color = 'var(--status-crit)';
            } else {
                dotElement.classList.add('status-warn');
                valElement.style.color = 'var(--status-warn)';
            }
        }
    });
    if (voltageChart) {
        voltageChart.data.labels.push(nowTime);
        voltageChart.data.datasets[0].data.push(vA);
        voltageChart.data.datasets[1].data.push(vB);
        voltageChart.data.datasets[2].data.push(vC);

        //залишаємо тільки останні 10 точок, щоб графік рухався
        if (voltageChart.data.labels.length > 10) {
            voltageChart.data.labels.shift();
            voltageChart.data.datasets.forEach(dataset => dataset.data.shift());
        }
        voltageChart.update();
    }

    document.getElementById('timestamp').innerText = `Оновлено: ${nowTime}`;
}

//кнопки управління
document.getElementById('updateBtn').onclick = updateData;
document.getElementById('autoBtn').onclick = function() {
    if (autoInterval) {
        clearInterval(autoInterval);
        autoInterval = null;
        this.innerText = "Автооновлення: ВИМК";
        this.classList.remove('active');
    } else {
        updateData();
        autoInterval = setInterval(updateData, CONFIG.UPDATE_INTERVAL);
        this.innerText = "Автооновлення: УВІМК";
        this.classList.add('active');
    }
};

//запуск при завантаженні сторінки
window.onload = () => {
    createCards();
    initChart();
    updateData();
};