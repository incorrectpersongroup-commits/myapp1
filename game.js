// СИСТЕМА АВТОРИЗАЦИИ И СОХРАНЕНИЯ
let currentUser = null;
let userStats = {};

// ПОЛНАЯ БАЗА СЕТОВ - 23 СЕТА!
const sets = [
    {
        name: "СЕТ КЛАССИКА",
        description: "Базовый сет с классическими роллами",
        items: ["РОЛИК 1", "РОЛИК 2", "РОЛИК 3", "РОЛИК 6", "РОЛИК 7", "РОЛИК 8"],
        totalWeight: "~600 гр",
        points: 100,
        type: "classic"
    },
    {
        name: "СЕТ Я ХУДЕЮ", 
        description: "Легкий сет для правильного питания",
        items: ["ФИЛАДЕЛЬФИЯ ЛАЙТ", "РОЛИК С КРЕВЕТКОЙ И СЫРОМ", "РОЛИК 1", "РОЛИК 7"],
        totalWeight: "535 гр",
        points: 80,
        type: "light"
    },
    {
        name: "СЕТ ФИЛАДЕЛЬФИЯ 1",
        description: "Премиальный сет с филадельфией", 
        items: ["КАЛИФОРНИЯ С ТУНЦОМ", "НИДЗИ РОЛЛ", "ФИЛАДЕЛЬФИЯ КЛАССИЧЕСКАЯ", "РОЛИК 1", "РОЛИК 7", "2x СУШИ СПАЙСИ КРАБ", "СУШИ ОРЕХОВЫЙ ЧУКА"],
        totalWeight: "~800 гр",
        points: 150,
        type: "premium"
    },
    {
        name: "СЕТ ФИЛАДЕЛЬФИЯ 2",
        description: "Второй вариант с филадельфией",
        items: ["ФИЛАДЕЛЬФИЯ КЛАССИЧЕСКАЯ", "КАЛИФОРНИЯ С КРЕВЕТКОЙ", "РОЛИК 5", "СУШИ ОРЕХОВЫЙ ЧУКА", "ЖАРЕНЫЙ МУРАКАМИ"],
        totalWeight: "~750 гр",
        points: 120,
        type: "premium"
    },
    {
        name: "СЕТ УДАЧНЫЙ",
        description: "Удачное сочетание роллов",
        items: ["ФИЛАДЕЛЬФИЯ ЛАЙТ", "ЖАРЕНЫЙ БОСТОН", "ЗАПЕЧЕННЫЙ ШИРО"],
        totalWeight: "~600 гр",
        points: 90,
        type: "balanced"
    },
    {
        name: "СЕТ 50 РОЛЛОВ",
        description: "Большой сет на компанию",
        items: ["ЖАРЕНЫЙ МУРАКАМИ", "ЗАПЕЧЕННЫЙ БАНКАЙ", "КОНАН РОЛЛ", "ТЕЙШОКУ РОЛЛ", "ФИЛАДЕЛЬФИЯ В КУНЖУТЕ"],
        totalWeight: "~900 гр",
        points: 180,
        type: "large"
    },
    {
        name: "СЕТ КИЛОГРАММ",
        description: "Весомый сет на 1 кг",
        items: ["ЖАРЕНЫЙ ОСТРЫЙ КРАБ", "ЖАРЕНЫЙ ЧИКЕН ГАРЛИК", "ЗАПЕЧЕННЫЙ ДОМИНО РОЛЛ", "КОНАН РОЛЛ", "НАГАТО РОЛЛ"],
        totalWeight: "~1000 гр",
        points: 160,
        type: "large"
    },
    {
        name: "СЕТ ГОРЯЧИЙ",
        description: "Сет с горячими роллами",
        items: ["ЗАПЕЧЕННЫЙ КОРОЛЕВСКИЙ РОЛЛ", "ЖАРЕНЫЙ ЧИКЕН ГАРЛИК", "ЖАРЕНЫЙ ОСТРЫЙ КРАБ РОЛЛ", "ЗАПЕЧЕННЫЙ ШИРО", "ФИЛАДЕЛЬФИЯ КЛАССИЧЕСКАЯ"],
        totalWeight: "~950 гр",
        points: 170,
        type: "hot"
    },
    {
        name: "СЕТ ПУТЬ САМУРАЯ",
        description: "Экзотический сет с разными вкусами",
        items: ["ГУЙЯн РОЛЛ", "ТАЙБЕЙ РОЛЛ", "РОЛИК 1", "КРЕВЕТКА ХИТ РОЛЛ", "ЖАРЕНЫЙ ЧИКЕН ГАРЛИК РОЛЛ", "МИСТЕР КРАБС РОЛЛ", "ЗАПЕЧЕННЫЙ ДОМИНО РОЛЛ"],
        totalWeight: "~1200 гр",
        points: 200,
        type: "exotic"
    },
    {
        name: "СЕТ ЗАПЕЧЕННЫЙ",
        description: "Сет из запеченных роллов",
        items: ["ЗАПЕЧЕННЫЙ ИНЬ-ЯНЬ РОЛЛ", "ЗАПЕЧЕННЫЙ ДОМИНО РОЛЛ", "ЗАПЕЧЕННЫЙ БАНКАЙ РОЛЛ", "КОНАН РОЛЛ"],
        totalWeight: "~700 гр",
        points: 140,
        type: "baked"
    },
    {
        name: "СЕТ ЛАКОМКА",
        description: "Для настоящих гурманов",
        items: ["ОСЕКИ РОЛЛ", "ЖАРЕНЫЙ НАТТО РОЛЛ", "ЖАРЕНЫЙ ХАРУКА РОЛЛ", "ЗАПЕЧЕННЫЙ ДОМИНО РОЛЛ"],
        totalWeight: "~650 гр",
        points: 130,
        type: "gourmet"
    },
    {
        name: "СЕТ ОДИН НА ДВОИХ",
        description: "Идеальный сет для пары",
        items: ["ЗАПЕЧЕННЫЙ ШИРО РОЛЛ", "ЗАПЕЧЕННЫЙ ИНЬ-ЯНЬ РОЛЛ", "ЖАРЕНЫЙ ХАРУКА РОЛЛ", "ЗАПЕЧЕННЫЙ ДОМИНО РОЛЛ"],
        totalWeight: "~800 гр",
        points: 150,
        type: "couple"
    },
    {
        name: "СЕТ КАРАПУЗ",
        description: "Сет для детей",
        items: ["ЗАПЕЧЕННЫЙ ИНЬ-ЯНЬ РОЛЛ", "ФИЛАДЕЛЬФИЯ КЛАССИЧЕСКАЯ", "ТАЙБЕЙ РОЛЛ", "ЖАРЕНЫЙ ЛИШУЙ", "КОНАН РОЛЛ"],
        totalWeight: "~750 гр",
        points: 120,
        type: "kids"
    },
    {
        name: "СЕТ 100 РОЛЛОВ",
        description: "Огромный сет на большую компанию",
        items: ["ЖАРЕНЫЙ МУРАКАМИ", "ЖАРЕНЫЙ ЯВАРА", "ЗАПЕЧЕННЫЙ БАНКАЙ", "ЗАПЕЧЕННЫЙ ШИРО", "КОНАН РОЛЛ", "НАГАТО РОЛЛ", "ТЕЙШОКУ РОЛЛ", "ФИЛАДЕЛЬФИЯ В КУНЖУТЕ", "КАЛИФОРНИЯ С КРЕВЕТКОЙ", "ФИЛАДЕЛЬФИЯ КЛАССИЧЕСКАЯ"],
        totalWeight: "~2000 гр",
        points: 300,
        type: "xl"
    },
    {
        name: "СЕТ 2 КИЛОГРАММА",
        description: "Гигантский сет на 2 кг",
        items: ["ЖАРЕНЫЙ ЭБИ", "ЖАРЕНЫЙ СЯКЕ", "ЖАРЕНЫЙ УНАГИ", "КАЛИФОРНИЯ С КРАБОМ", "НАГАТО РОЛЛ", "ФИЛАДЕЛЬФИЯ КЛАССИЧЕСКАЯ", "РОЛИК 5", "РОЛИК 7", "ФИЛАДЕЛЬФИЯ В КУНЖУТЕ"],
        totalWeight: "~2000 гр",
        points: 280,
        type: "xxl"
    },
    {
        name: "СЕТ ЗА 300",
        description: "Бюджетный сет",
        items: ["КАЛИФОРНИЯ С КРАБОМ", "РОЛИК 8", "ГУЙЯН РОЛЛ"],
        totalWeight: "~400 гр",
        points: 60,
        type: "budget"
    },
    {
        name: "СЕТ КАПИБАРА",
        description: "Экзотический сет",
        items: ["КРЕВЕТКА ХИТ", "МИСТЕР КРАБС", "ЖАРЕНЫЙ НАНЬЯН", "ЗАПЕЧЕННЫЙ ДОМИНО"],
        totalWeight: "~600 гр",
        points: 110,
        type: "exotic"
    },
    {
        name: "СЕТ ЖАРЕНЫЙ",
        description: "Сет из жареных роллов",
        items: ["ЖАРЕНЫЙ МУРАКАМИ", "ЖАРЕНЫЙ ЯВАРА", "ЖАРЕНЫЙ ЛИШУЙ", "ЖАРЕНЫЙ ХАРУКА"],
        totalWeight: "~700 гр",
        points: 140,
        type: "fried"
    },
    {
        name: "СЕТ ПРИВЕТ АНДРЕИ",
        description: "Разнообразный сет",
        items: ["ЖАРЕНЫЙ МУРАКАМИ", "ЖАРЕНЫЙ ТАМУРА", "ЖАРЕНЫЙ УНАГИ", "ЗАПЕЧЕННЫЙ ДОМИНО", "КАЛИФОРНИЯ С ЛОСОСЕМ", "РОЛИК 1", "РОЛИК 7", "ТАЙБЕЙ РОЛЛ", "ФИЛАДЕЛЬФИЯ КЛАССИЧЕСКАЯ", "ЦЕЗАРЬ РОЛЛ"],
        totalWeight: "~1500 гр",
        points: 250,
        type: "variety"
    },
    {
        name: "СЕТ ЧУНГА ЧАНГА",
        description: "Яркий и разнообразный сет",
        items: ["ЖАРЕНЫЙ ОСТРЫЙ КРАБ", "ЖАРЕНЫЙ ЧИКЕН ГАРЛИК", "ЗАПЕЧЕННЫЙ ШИРО", "ЗАПЕЧЕННЫЙ ИНЬ-ЯНЬ", "НАГАТО РОЛЛ", "ТЕЙШОКУ РОЛЛ", "МИСТЕР КРАБС РОЛЛ", "КАЛИФОРНИЯ С КРАБОМ", "ФИЛАДЕЛЬФИЯ В КУНЖУТЕ", "ФИЛАДЕЛЬФИЯ КЛАССИЧЕСКАЯ"],
        totalWeight: "~1800 гр",
        points: 270,
        type: "colorful"
    },
    {
        name: "СЕТ ЯПОНСКИЙ ГОРОДОВОЙ",
        description: "Сет с японскими мотивами",
        items: ["ЖАРЕНЫЙ ЭБИ", "ЖАРЕНЫЙ СЯКЕ", "ЖАРЕНЫЙ УНАГИ", "ЗАПЕЧЕННЫЙ САКУРА", "РОЛИК 1", "РОЛИК 5", "КРЕВЕТКА ХИТ РОЛЛ", "ТЕЙШОКУ РОЛЛ", "ФИЛАДЕЛЬФИЯ КЛАССИЧЕСКАЯ", "МИСТЕР КРАБС РОЛЛ"],
        totalWeight: "~1600 гр",
        points: 260,
        type: "japanese"
    },
    {
        name: "СЕТ ОТПУЗА",
        description: "Сытный сет",
        items: ["ЖАРЕНЫЙ КАЙСО ТЕМПУРА РОЛЛ", "ЖАРЕНЫЙ ЛИШУЙ", "ЖАРЕНЫЙ ЧИКЕН ГАРЛИК", "ЗАПЕЧЕННЫЙ ГИФУ РОЛЛ", "ЗАПЕЧЕННЫЙ КАЛИФОРНИЯ С КРЕВЕТКОЙ", "ВУЛКАН РОЛЛ", "КОНАН РОЛЛ", "ТЕЙШОКУ РОЛЛ", "ФИЛАДЕЛЬФИЯ КЛАССИЧЕСКАЯ", "ЦЕЗАРЬ РОЛЛ"],
        totalWeight: "~1900 гр",
        points: 290,
        type: "filling"
    },
    {
        name: "СЕТ ИМПЕРАТОРСКИЙ",
        description: "Роскошный сет",
        items: ["ЖАРЕНЫЙ БОВ РОЛЛ", "ЖАРЕНЫЙ ТАМУРА РОЛЛ", "ЗАПЕЧЕННЫЙ ГИФУ РОЛЛ", "ЗАПЕЧЕННЫЙ ШИРО РОЛЛ", "ВУЛКАН РОЛЛ", "КАЛИФОРНИЯ С ТУНЦОМ", "РОЛИК 1", "ФИЛАДЕЛЬФИЯ КЛАССИЧЕСКАЯ", "ЦЕЗАРь РОЛЛ"],
        totalWeight: "~1700 гр",
        points: 280,
        type: "imperial"
    }
];

// Все возможные роллы для сборки
const allRolls = [
    "РОЛИК 1", "РОЛИК 2", "РОЛИК 3", "РОЛИК 5", "РОЛИК 6", "РОЛИК 7", "РОЛИК 8",
    "ФИЛАДЕЛЬФИЯ ЛАЙТ", "ФИЛАДЕЛЬФИЯ КЛАССИЧЕСКАЯ", "ФИЛАДЕЛЬФИЯ В КУНЖУТЕ",
    "КАЛИФОРНИЯ С КРЕВЕТКОЙ", "КАЛИФОРНИЯ С ЛОСОСЕМ", "КАЛИФОРНИЯ С КРАБОМ", "КАЛИФОРНИЯ С ТУНЦОМ",
    "ЖАРЕНЫЙ ЭБИ", "ЖАРЕНЫЙ СЯКЕ", "ЖАРЕНЫЙ УНАГИ", "ЖАРЕНЫЙ МУРАКАМИ", "ЖАРЕНЫЙ БОСТОН",
    "ЖАРЕНЫЙ ТАМУРА", "ЖАРЕНЫЙ ЯВАРА", "ЖАРЕНЫЙ ЛИШУЙ", "ЖАРЕНЫЙ ХАРУКА", "ЖАРЕНЫЙ ОСТРЫЙ КРАБ",
    "ЖАРЕНЫЙ ЧИКЕН ГАРЛИК", "ЖАРЕНЫЙ БОВ РОЛЛ", "ЖАРЕНЫЙ КАЙСО ТЕМПУРА РОЛЛ", "ЖАРЕНЫЙ НАТТО РОЛЛ", "ЖАРЕНЫЙ НАНЬЯН",
    "ЗАПЕЧЕННЫЙ ШИРО", "ЗАПЕЧЕННЫЙ БАНКАЙ", "ЗАПЕЧЕННЫЙ ДОМИНО", "ЗАПЕЧЕННЫЙ ИНЬ-ЯНЬ", "ЗАПЕЧЕННЫЙ КОРОЛЕВСКИЙ",
    "ЗАПЕЧЕННЫЙ САКУРА", "ЗАПЕЧЕННЫЙ ГИФУ", "ЗАПЕЧЕННЫЙ КАЛИФОРНИЯ С КРЕВЕТКОЙ",
    "ТЕЙШОКУ РОЛЛ", "НИДЗИ РОЛЛ", "КОНАН РОЛЛ", "НАГАТО РОЛЛ", "МИСТЕР КРАБС РОЛЛ",
    "КРЕВЕТКА ХИТ РОЛЛ", "ВУЛКАН РОЛЛ", "ЦЕЗАРЬ РОЛЛ", "ОСЕКИ РОЛЛ", "ГУЙЯН РОЛЛ", "ТАЙБЕЙ РОЛЛ",
    "СУШИ СПАЙСИ КРАБ", "СУШИ ОРЕХОВЫЙ ЧУКА", "СУШИ СЯКЕ",
    "РОЛИК С КРЕВЕТКОЙ И СЫРОМ", "РОЛИК С КРАБОВЫМ МУССОМ"
];

// Игровые переменные
let score = 0;
let level = 1;
let currentSet = null;
let selectedRolls = [];
let setsCompleted = 0;
let setsBuilt = 0;

// ========== СИСТЕМА АВТОРИЗАЦИИ ==========

function loadSavedData() {
    const savedUser = localStorage.getItem('sushiChef_user');
    const savedStats = localStorage.getItem('sushiChef_stats');
    
    if (savedUser) currentUser = JSON.parse(savedUser);
    if (savedStats) userStats = JSON.parse(savedStats);
}

function saveData() {
    if (currentUser) localStorage.setItem('sushiChef_user', JSON.stringify(currentUser));
    if (userStats) localStorage.setItem('sushiChef_stats', JSON.stringify(userStats));
}

function login() {
    const username = document.getElementById('username').value.trim();
    const restaurant = document.getElementById('restaurant').value.trim();
    
    if (!username) {
        showMessage('❌ Внимание', 'Введи свое имя для начала работы!');
        return;
    }
    
    currentUser = {
        username: username,
        restaurant: restaurant || 'Не указан',
        firstLogin: new Date().toLocaleDateString('ru-RU')
    };
    
    const userKey = username.toLowerCase();
    if (!userStats[userKey]) {
        userStats[userKey] = {
            totalScore: 0, bestScore: 0, level: 1, setsCompleted: 0, setsBuilt: 0, experience: '1 день'
        };
    }
    
    loadUserStats(userKey);
    saveData();
    switchScreen('gameScreen');
    updateUserDisplay();
    createSetButtons();
    createRollButtons();
    showQuickMessage(`👋 Добро пожаловать, ${username}!`);
}

function loadUserStats(userKey) {
    const stats = userStats[userKey];
    score = stats.totalScore || 0;
    level = stats.level || 1;
    setsCompleted = stats.setsCompleted || 0;
    setsBuilt = stats.setsBuilt || 0;
}

function logout() {
    if (confirm('Точно хочешь выйти? Весь прогресс сохранится.')) {
        saveUserProgress();
        currentUser = null;
        switchScreen('loginScreen');
        resetGameState();
    }
}

function switchScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function updateUserDisplay() {
    if (currentUser) {
        document.getElementById('userDisplay').textContent = `Шеф: ${currentUser.username}`;
        document.getElementById('restaurantDisplay').textContent = currentUser.restaurant;
    }
}

// ========== ОСНОВНАЯ ИГРОВАЯ ЛОГИКА ==========

function initGame() {
    loadSavedData();
    
    if (currentUser) {
        const userKey = currentUser.username.toLowerCase();
        loadUserStats(userKey);
        switchScreen('gameScreen');
        updateUserDisplay();
        createSetButtons();
        createRollButtons();
        updateDisplay();
    } else {
        switchScreen('loginScreen');
    }
}

// ИСПРАВЛЕННАЯ ФУНКЦИЯ - БЕЗ СОРТИРОВКИ!
function createSetButtons() {
    const setsContainer = document.getElementById('setsContainer');
    setsContainer.innerHTML = '';
    
    // ПРОСТО ВЫВОДИМ СЕТЫ В ИХ ОРИГИНАЛЬНОМ ПОРЯДКЕ
    sets.forEach((set, index) => {
        const setCard = document.createElement('div');
        setCard.className = 'set-card';
        setCard.innerHTML = `
            <div class="set-header">
                <span class="set-name">${set.name}</span>
                <span class="set-weight">${set.totalWeight}</span>
            </div>
            <div class="set-points">🎯 ${set.points} очков</div>
            <div class="set-type ${set.type}">${getSetTypeName(set.type)}</div>
            <div class="set-actions">
                <button class="btn-study" onclick="startSetStudy(${index})">📚 Изучить</button>
                <button class="btn-build" onclick="startSetBuild(${index})">🔨 Собрать</button>
            </div>
        `;
        setsContainer.appendChild(setCard);
    });
}

// Создание кнопок роллов для сборки
function createRollButtons() {
    const rollsContainer = document.getElementById('rollsContainer');
    rollsContainer.innerHTML = '';
    
    // Группируем роллы по типам
    const groupedRolls = {
        'Классические': allRolls.filter(roll => roll.includes('РОЛИК')),
        'Филадельфия': allRolls.filter(roll => roll.includes('ФИЛАДЕЛЬФИЯ')),
        'Калифорния': allRolls.filter(roll => roll.includes('КАЛИФОРНИЯ')),
        'Жареные': allRolls.filter(roll => roll.includes('ЖАРЕНЫЙ')),
        'Запеченные': allRolls.filter(roll => roll.includes('ЗАПЕЧЕННЫЙ')),
        'Специальные': allRolls.filter(roll => 
            !roll.includes('РОЛИК') && 
            !roll.includes('ФИЛАДЕЛЬФИЯ') && 
            !roll.includes('КАЛИФОРНИЯ') && 
            !roll.includes('ЖАРЕНЫЙ') && 
            !roll.includes('ЗАПЕЧЕННЫЙ')
        ),
        'Суши': allRolls.filter(roll => roll.includes('СУШИ'))
    };
    
    for (const [category, rolls] of Object.entries(groupedRolls)) {
        if (rolls.length > 0) {
            const categoryHeader = document.createElement('div');
            categoryHeader.className = 'roll-category';
            categoryHeader.textContent = `${category} (${rolls.length})`;
            rollsContainer.appendChild(categoryHeader);
            
            rolls.forEach(roll => {
                const button = document.createElement('div');
                button.className = 'roll-btn';
                button.textContent = roll;
                button.onclick = () => addRollToSet(roll);
                rollsContainer.appendChild(button);
            });
        }
    }
}

// Начало изучения сета
function startSetStudy(setIndex) {
    currentSet = sets[setIndex]; // ТЕПЕРЬ ОТКРЫВАЕТСЯ ПРАВИЛЬНЫЙ СЕТ!
    selectedRolls = [];
    
    document.getElementById('studyControls').style.display = 'grid';
    document.getElementById('buildControls').style.display = 'none';
    document.getElementById('rollsSection').style.display = 'none';
    
    updateDisplay();
    
    showMessage(
        '🍱 ИЗУЧЕНИЕ СЕТА', 
        `СЕТ: ${currentSet.name}\n\n${currentSet.description}\n\nВес: ${currentSet.totalWeight}\n\nСостав:\n${currentSet.items.map(item => `• ${item}`).join('\n')}`
    );
}

// Начало сборки сета  
function startSetBuild(setIndex) {
    currentSet = sets[setIndex]; // ТЕПЕРЬ ОТКРЫВАЕТСЯ ПРАВИЛЬНЫЙ СЕТ!
    selectedRolls = [];
    
    document.getElementById('studyControls').style.display = 'none';
    document.getElementById('buildControls').style.display = 'grid';
    document.getElementById('rollsSection').style.display = 'block';
    
    updateDisplay();
    
    showMessage(
        '🔨 СБОРКА СЕТА', 
        `СОБЕРИ: ${currentSet.name}\n\n${currentSet.description}\n\nВыбирай роллы из списка справа и собирай точный состав!`
    );
}

// Добавление ролла в собираемый сет
function addRollToSet(roll) {
    if (!currentSet) {
        showQuickMessage('❌ Сначала выбери сет для сборки!');
        return;
    }
    
    if (selectedRolls.length < 20) {
        selectedRolls.push(roll);
        updateDisplay();
        showQuickMessage(`✅ Добавлен: ${roll}`);
    } else {
        showQuickMessage('❌ Слишком много роллов!');
    }
}

// Удаление ролла из сета
function removeRollFromSet(index) {
    selectedRolls.splice(index, 1);
    updateDisplay();
    showQuickMessage('🗑️ Ролл удален');
}

// Обновление интерфейса
function updateDisplay() {
    document.getElementById('score').textContent = score;
    document.getElementById('level').textContent = level;
    document.getElementById('chefTitle').textContent = getChefTitle(level);
    
    const sushiMat = document.getElementById('sushiMat');
    const recipeInfo = document.getElementById('recipeInfo');
    
    if (currentSet) {
        const isStudyMode = document.getElementById('studyControls').style.display !== 'none';
        
        if (isStudyMode) {
            // РЕЖИМ ИЗУЧЕНИЯ
            recipeInfo.innerHTML = `
                <div class="current-set">
                    <h3>🍱 ИЗУЧАЕМ: ${currentSet.name}</h3>
                    <p>${currentSet.description}</p>
                    <p><strong>Вес: ${currentSet.totalWeight}</strong></p>
                    <div class="set-composition">
                        <h4>Состав сета:</h4>
                        ${currentSet.items.map(item => `<div class="set-item">• ${item}</div>`).join('')}
                    </div>
                    <p class="hint">Изучи состав сета и нажми "Изучил сет"</p>
                </div>
            `;
            
            sushiMat.innerHTML = `
                <div class="set-study-area">
                    <h4>📚 РЕЖИМ ИЗУЧЕНИЯ</h4>
                    <p>Внимательно изучи какие роллы входят в этот сет</p>
                    <p class="hint">Запомни состав для сборки!</p>
                </div>
            `;
        } else {
            // РЕЖИМ СБОРКИ
            recipeInfo.innerHTML = `
                <div class="current-set">
                    <h3>🔨 СОБИРАЕМ: ${currentSet.name}</h3>
                    <p>${currentSet.description}</p>
                    <p><strong>Вес: ${currentSet.totalWeight}</strong></p>
                    <div class="set-composition">
                        <h4>Нужно собрать:</h4>
                        ${currentSet.items.map(item => `<div class="set-item">• ${item}</div>`).join('')}
                    </div>
                    <p class="hint">Выбирай роллы из списка справа</p>
                </div>
            `;
            
            // Показываем собранные роллы
            if (selectedRolls.length > 0) {
                sushiMat.innerHTML = `
                    <h4>📦 ТВОИ РОЛЛЫ (${selectedRolls.length}):</h4>
                    <div class="selected-rolls">
                        ${selectedRolls.map((roll, index) => `
                            <div class="selected-roll pop-in" onclick="removeRollFromSet(${index})">
                                ${roll} ❌
                            </div>
                        `).join('')}
                    </div>
                    <p class="hint">Тапни на ролл чтобы удалить</p>
                `;
            } else {
                sushiMat.innerHTML = `
                    <div class="empty-state">
                        <p>🧻 Здесь появятся твои роллы</p>
                        <p class="hint">Выбирай роллы из списка справа</p>
                    </div>
                `;
            }
        }
    } else {
        // Нет выбранного сета
        recipeInfo.innerHTML = `
            <div class="welcome-message">
                <h3>👋 Добро пожаловать, ${currentUser ? currentUser.username : 'Шеф'}!</h3>
                <p>Выбери сет для изучения или сборки!</p>
                <p class="hint">📚 Изучи состав → 🔨 Собери из роллов</p>
            </div>
        `;
        
        sushiMat.innerHTML = `
            <div class="empty-state">
                <p>🎯 Выбери сет из списка слева</p>
                <p class="hint">Для каждого сета доступны изучение и сборка</p>
            </div>
        `;
    }
}

// Проверка собранного сета
function checkBuiltSet() {
    if (!currentSet) return false;
    
    const required = [...currentSet.items].sort().join(',');
    const provided = [...selectedRolls].sort().join(',');
    
    return required === provided;
}

// Завершение изучения сета
function finishStudy() {
    if (!currentSet) {
        showMessage('❌ Ошибка', 'Сначала выбери сет для изучения!');
        return;
    }
    
    setsCompleted++;
    let points = currentSet.points;
    score += points;
    
    showMessage(
        '🎓 СЕТ ИЗУЧЕН!', 
        `Ты успешно изучил состав сета "${currentSet.name}"!\n\n+${points} очков!\nВсего изучено сетов: ${setsCompleted}`
    );
    
    levelUpCheck();
    saveUserProgress();
    
    setTimeout(() => {
        currentSet = null;
        updateDisplay();
    }, 2000);
}

// Завершение сборки сета
function finishBuild() {
    if (!currentSet) {
        showMessage('❌ Ошибка', 'Сначала выбери сет для сборки!');
        return;
    }
    
    if (selectedRolls.length === 0) {
        showMessage('❌ Ошибка', 'Сначала собери роллы для сета!');
        return;
    }
    
    if (checkBuiltSet()) {
        // УСПЕШНАЯ СБОРКА
        setsBuilt++;
        let points = Math.floor(currentSet.points * 1.5);
        score += points;
        
        showMessage(
            '🎉 ИДЕАЛЬНАЯ СБОРКА!', 
            `Ты правильно собрал сет "${currentSet.name}"!\n\n+${points} очков!\nВсего собрано сетов: ${setsBuilt}`
        );
        
        levelUpCheck();
        saveUserProgress();
        
        setTimeout(() => {
            currentSet = null;
            selectedRolls = [];
            updateDisplay();
        }, 2000);
        
    } else {
        // ОШИБКА В СБОРКЕ
        showMessage(
            '❌ ОШИБКА СБОРКИ', 
            `Нужно собрать:\n${currentSet.items.map(item => `• ${item}`).join('\n')}\n\nТы собрал:\n${selectedRolls.map(item => `• ${item}`).join('\n')}\n\nСравни и попробуй еще раз!`
        );
        score = Math.max(0, score - 10);
        updateDisplay();
        saveUserProgress();
    }
}

// Проверка повышения уровня
function levelUpCheck() {
    const oldLevel = level;
    level = Math.max(1, Math.floor(score / 100) + 1);
    
    if (level > oldLevel) {
        showMessage(
            '🎊 ПОВЫШЕНИЕ!', 
            `Новый уровень: ${level}\nТеперь ты ${getChefTitle(level)}`
        );
    }
}

// Очистка
function resetKitchen() {
    currentSet = null;
    selectedRolls = [];
    document.getElementById('studyControls').style.display = 'none';
    document.getElementById('buildControls').style.display = 'none';
    document.getElementById('rollsSection').style.display = 'none';
    updateDisplay();
    showQuickMessage('🔄 Сброс');
}

// Сброс игрового состояния
function resetGameState() {
    score = 0;
    level = 1;
    currentSet = null;
    selectedRolls = [];
    setsCompleted = 0;
    setsBuilt = 0;
    document.getElementById('studyControls').style.display = 'none';
    document.getElementById('buildControls').style.display = 'none';
    document.getElementById('rollsSection').style.display = 'none';
}

// Сохранение прогресса
function saveUserProgress() {
    if (!currentUser) return;
    
    const userKey = currentUser.username.toLowerCase();
    
    userStats[userKey] = {
        totalScore: score,
        bestScore: Math.max(userStats[userKey]?.bestScore || 0, score),
        level: level,
        setsCompleted: setsCompleted,
        setsBuilt: setsBuilt,
        experience: calculateExperience()
    };
    
    saveData();
}

function calculateExperience() {
    const total = setsCompleted + setsBuilt;
    const days = Math.max(1, Math.floor(total / 2));
    if (days === 1) return '1 день';
    if (days < 5) return `${days} дня`;
    if (days < 21) return `${days} дней`;
    const months = Math.floor(days / 30);
    return months === 1 ? '1 месяц' : `${months} месяцев`;
}

// ========== СИСТЕМА СТАТИСТИКИ ==========

function showStats() {
    if (!currentUser) return;
    
    const userKey = currentUser.username.toLowerCase();
    const stats = userStats[userKey] || {};
    const progress = Math.round(((stats.setsCompleted || 0) / sets.length) * 100);
    
    document.getElementById('statName').textContent = currentUser.username;
    document.getElementById('statRestaurant').textContent = currentUser.restaurant;
    document.getElementById('statExperience').textContent = stats.experience || '1 день';
    
    document.getElementById('statTotalScore').textContent = stats.totalScore || 0;
    document.getElementById('statBestScore').textContent = stats.bestScore || 0;
    document.getElementById('statLevel').textContent = stats.level || 1;
    document.getElementById('statTitle').textContent = getChefTitle(stats.level || 1);
    
    document.getElementById('statSetsCompleted').textContent = stats.setsCompleted || 0;
    document.getElementById('statSetsBuilt').textContent = stats.setsBuilt || 0;
    document.getElementById('statProgress').textContent = `${progress}%`;
    
    switchScreen('statsScreen');
}

function hideStats() {
    switchScreen('gameScreen');
}

function resetProgress() {
    if (confirm('❌ ТОЧНО СБРОСИТЬ ВЕСЬ ПРОГРЕСС?\nЭто действие нельзя отменить!')) {
        if (currentUser) {
            const userKey = currentUser.username.toLowerCase();
            delete userStats[userKey];
            localStorage.removeItem('sushiChef_stats');
            resetGameState();
            updateDisplay();
            hideStats();
            showMessage('🔄 Прогресс сброшен', 'Ты начинаешь с чистого листа!');
        }
    }
}

// ========== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ==========

function getSetTypeName(type) {
    const typeNames = {
        'classic': 'Классика', 'light': 'Легкий', 'premium': 'Премиум', 'balanced': 'Сбалансированный',
        'large': 'Большой', 'hot': 'Горячий', 'exotic': 'Экзотический', 'baked': 'Запеченный',
        'gourmet': 'Гурме', 'couple': 'Для пары', 'kids': 'Детский', 'xl': 'Огромный',
        'xxl': 'Гигантский', 'budget': 'Бюджетный', 'fried': 'Жареный', 'variety': 'Разнообразный',
        'colorful': 'Яркий', 'japanese': 'Японский', 'filling': 'Сытный', 'imperial': 'Императорский'
    };
    return typeNames[type] || type;
}

function getChefTitle(level) {
    const titles = {
        1: 'Новичок 🎒', 2: 'Помощник 👨‍🍳', 3: 'Сушист 🍣', 4: 'Старший сушист 🥢',
        5: 'Шеф-повар 👨‍💼', 6: 'Мастер суши 🥇', 7: 'Легенда кухни 🏆', 8: 'Бог суши 🙏'
    };
    return titles[level] || titles[Math.min(level, 8)];
}

function showMessage(title, text) {
    alert(`${title}\n\n${text}`);
}

function showQuickMessage(text) {
    console.log(text);
}

// Запуск при загрузке
window.onload = initGame;