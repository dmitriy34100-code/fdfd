const flagsData = [
    { name: "Албания", x: 0, y: 0 }, { name: "Андорра", x: 1, y: 0 }, { name: "Австрия", x: 2, y: 0 },
    { name: "Беларусь", x: 3, y: 0 }, { name: "Бельгия", x: 4, y: 0 }, { name: "Босния", x: 5, y: 0 },
    { name: "Болгария", x: 0, y: 1 }, { name: "Хорватия", x: 1, y: 1 }, { name: "Кипр", x: 2, y: 1 },
    { name: "Чехия", x: 3, y: 1 }, { name: "Дания", x: 4, y: 1 }, { name: "Эстония", x: 5, y: 1 },
    { name: "Финляндия", x: 0, y: 2 }, { name: "Франция", x: 1, y: 2 }, { name: "Германия", x: 2, y: 2 },
    { name: "Греция", x: 3, y: 2 }, { name: "Венгрия", x: 4, y: 2 }, { name: "Исландия", x: 5, y: 2 }
];

const game = {
    lvl: 1,
    lives: 3,
    time: 60,
    score: 0,
    timer: null,
    correct: null,

    start(level) {
        this.lvl = level;
        this.score = 0;
        this.lives = 3;
        this.time = 60;
        
        document.getElementById('start-screen').classList.add('hidden');
        document.getElementById('end-screen').classList.add('hidden');
        document.getElementById('game-screen').classList.remove('hidden');
        
        if(level === 2) {
            document.getElementById('timer-box').classList.remove('hidden');
            document.getElementById('lives-box').classList.add('hidden');
            this.startTimer();
        }
        this.nextStep();
    },

    startTimer() {
        clearInterval(this.timer);
        this.timer = setInterval(() => {
            this.time--;
            document.getElementById('timer-val').innerText = this.time;
            if(this.time <= 0) this.end("Время вышло!");
        }, 1000);
    },

    nextStep() {
        const feedback = document.getElementById('feedback');
        feedback.innerText = "";
        
        const shuffled = [...flagsData].sort(() => 0.5 - Math.random());
        const options = shuffled.slice(0, 4);
        this.correct = options[Math.floor(Math.random() * 4)];
        
        document.getElementById('country-name').innerText = this.correct.name;
        document.getElementById('level-val').innerText = this.lvl;
        document.getElementById('lives-val').innerText = this.lives;

        const grid = document.getElementById('options-grid');
        grid.innerHTML = '';

        options.forEach(flag => {
            const card = document.createElement('div');
            card.className = 'flag-card';
            // Координаты спрайта (рассчитаны под сетку изображения)
            card.style.backgroundPosition = `-${flag.x * 123.3}px -${flag.y * 125.5}px`;
            card.onclick = () => this.check(flag);
            grid.appendChild(card);
        });
    },

    check(selected) {
        if(selected.name === this.correct.name) {
            this.score++;
            if(this.score === 5 && this.lvl === 1) {
                alert("Уровень 1 пройден! Начинаем испытание на время.");
                this.start(2);
            } else if (this.score === 10 && this.lvl === 2) {
                this.end("Вы победили! Все флаги угаданы!");
            } else {
                this.nextStep();
            }
        } else {
            this.handleError();
        }
    },

    handleError() {
        const feedback = document.getElementById('feedback');
        feedback.style.color = '#ef4444';
        
        if(this.lvl === 1) {
            this.lives--;
            document.getElementById('lives-val').innerText = this.lives;
            feedback.innerText = "Ошибка! -1 жизнь";
            if(this.lives <= 0) this.end("Попытки закончились");
        } else {
            this.time -= 5;
            document.getElementById('timer-val').innerText = this.time;
            feedback.innerText = "Ошибка! -5 секунд";
            if(this.time <= 0) this.end("Время вышло");
        }
    },

    end(msg) {
        clearInterval(this.timer);
        document.getElementById('game-screen').classList.add('hidden');
        document.getElementById('end-screen').classList.remove('hidden');
        document.getElementById('end-title').innerText = msg;
        document.getElementById('final-score-val').innerText = this.score;
    }
};
