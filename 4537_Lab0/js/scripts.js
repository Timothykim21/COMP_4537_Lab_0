import { STRINGS } from "../lang/messages/en/strings.js";

class GameButton {
    constructor(id, color, container, clickCallback) {
        this.id = id;
        this.element = document.createElement('button');
        this.element.innerHTML = id;
        this.element.style.backgroundColor = color;
        this.element.className = 'game-button';

        container.appendChild(this.element);

        this.element.onclick = () => clickCallback(this);
    }

    hideNumber() {
        this.element.innerHTML = "";
    }

    revealNumber() {
        this.element.innerHTML = this.id;
    }

    moveToRandom() {
        const container = document.getElementById('buttonArea');

        const areaWidth = container.clientWidth;
        const areaHeight = container.clientHeight;
        const maxX = areaWidth- 100;
        const maxY = areaHeight - 100;
        this.element.style.position = 'absolute';
        this.element.style.left = `${Math.max(0, Math.random() * maxX)}px`;
        this.element.style.top = `${Math.max(0, Math.random() * maxY)}px`;
    }
}

class GameUI {
    constructor() {
        this.title = document.getElementById('title');
        this.input = document.getElementById('numInput');
        this.goBtn = document.getElementById('goBtn');
        this.inputLabel = document.getElementById('inputLabel');
        this.container = document.getElementById('buttonArea');
        this.messageArea = document.getElementById('messageArea');

        this.goBtn.textContent = STRINGS.GO;
        this.inputLabel.textContent = STRINGS.HOW_MANY;
        this.title.textContent = STRINGS.TITLE
    }

    getNumberOfButtons() {
        const val = parseInt(this.input.value);
        if (isNaN(val) || val < 3 || val > 7) {
            alert(STRINGS.INVALID_INPUT);
            return null;
        }
        return val;
    }

    displayMessage(text) {
        this.messageArea.textContent = text;
    }

    clearContainer() {
        this.container.innerHTML = STRINGS.BLANK;
    }
}

class GameManager {
    constructor() {
        this.ui = new GameUI();
        this.buttons = [];
        this.clickCount = 0;
        this.isLocked = true;
        this.ui.goBtn.onclick = () => this.startGame();
    }

    startGame() {
        const n = this.ui.getNumberOfButtons();
        if (!n) return;

        this.ui.clearContainer();
        this.buttons = [];
        this.clickCount = 0;
        this.isLocked = true;
        this.ui.displayMessage("");

        for (let i = 1; i <= n; i++) {
            const randomColor = this.getRandomColor();
            const btn = new GameButton(i, randomColor, this.ui.container, (clickedBtn) => {
                this.handleGuess(clickedBtn);
            });
            this.buttons.push(btn);
        }

        setTimeout(() => {
            this.beginScramble(n);
        }, n * 1000);
    }

    handleGuess(btn) {
        if (this.isLocked) return;

        const expectedButton = this.buttons[this.clickCount];

        if (btn.id === expectedButton.id) {
            btn.revealNumber();
            this.clickCount++;

            if (this.clickCount === this.buttons.length) {
                this.ui.displayMessage(STRINGS.EXCELLENT);
            }
        } else {
            this.revealAll();
            this.ui.displayMessage(STRINGS.WRONG);
            this.isLocked = true;
        }


    }

    beginScramble(n) {
        this.buttons.forEach(btn => btn.hideNumber());

        let scrambleCount = 0;

        const interval = setInterval(() => {
            this.buttons.forEach(btn => btn.moveToRandom());
            scrambleCount++;
            this.isLocked = false;

            if (scrambleCount >= n) {
                clearInterval(interval);
            }
        }, 2000);
    }

    getRandomColor() {
        return '#' + Math.floor(Math.random()*16777215).toString(16);
    }

    revealAll() {
        this.buttons.forEach(btn => btn.revealNumber());
    }
}

new GameManager();