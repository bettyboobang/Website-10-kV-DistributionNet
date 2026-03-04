const CONFIG = {
    UPDATE_INTERVAL: 3000, 
    NETWORK_PARAMS: [
        //напруга на вводі
        { id: 'u_a', name: 'Напруга Фаза А', unit: 'кВ', min: 9, max: 11, normMin: 9.5, normMax: 10.5 },
        { id: 'u_b', name: 'Напруга Фаза B', unit: 'кВ', min: 9, max: 11, normMin: 9.5, normMax: 10.5 },
        { id: 'u_c', name: 'Напруга Фаза C', unit: 'кВ', min: 9, max: 11, normMin: 9.5, normMax: 10.5 },
        
        //струм
        { id: 'i_a', name: 'Струм Фаза А', unit: 'А', min: 10, max: 300, normMin: 50, normMax: 250 },
        { id: 'i_b', name: 'Струм Фаза B', unit: 'А', min: 10, max: 300, normMin: 50, normMax: 250 },
        { id: 'i_c', name: 'Струм Фаза C', unit: 'А', min: 10, max: 300, normMin: 50, normMax: 250 },
        
        //потужність
        { id: 'p_act', name: 'Активна потужність', unit: 'МВт', min: 0, max: 3, normMin: 0.5, normMax: 2.5 },
        { id: 'q_react', name: 'Реактивна потуж.', unit: 'МВар', min: -1, max: 1, normMin: -0.05, normMax: 0.05 }, // 2% від 2.5 МВт
        
        //додаткові параметри
        { id: 'temp', name: 'Температура кабелів', unit: '°C', min: 20, max: 100, normMin: 20, normMax: 70 },
        { id: 'meter', name: 'Лічильник', unit: 'кВт·год', isCounter: true },
        { id: 'switch', name: 'Головний вимикач', isStatus: true }
    ]
};