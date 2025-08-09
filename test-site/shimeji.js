// shimeji.js
document.addEventListener("DOMContentLoaded", async () => {
    const imgSrc = 'chibi.gif'; // Здесь замените путь на реальный файл изображения

    // Загружаем изображение
    const loadImage = async () => {
        const img = new Image();
        img.src = imgSrc;
        return await new Promise(resolve => img.onload = resolve(img));
    };

    // Класс персонажа
    class ShimejiCharacter {
        constructor(container) {
            this.container = container;
            this.imgElement = null;
            this.currentPosition = 0;
            this.targetPosition = Math.floor(Math.random() * (window.innerWidth - 100)); // Начальная позиция
            this.movingSpeed = 2; // Скорость передвижения пикселей/секунду
            this.isJumping = false;
        }

        // Запускаем движение персонажа
        startMoving() {
            requestAnimationFrame(this.update.bind(this));
        }

        // Основной цикл обновления положения
        update() {
            if (!this.isJumping) {
                let diff = this.targetPosition - this.currentPosition;
                if (Math.abs(diff) < this.movingSpeed) {
                    this.currentPosition = this.targetPosition;
                    this.setNewTarget(); // Выбираем новую позицию
                } else {
                    this.currentPosition += diff / Math.abs(diff) * this.movingSpeed;
                }
            }
            
            this.container.style.left = `${this.currentPosition}px`;
            requestAnimationFrame(this.update.bind(this));
        }

        // Назначаем новый пункт назначения
        setNewTarget() {
            this.targetPosition = Math.floor(Math.random() * (window.innerWidth - 100)); // Новая цель должна учитывать ширину персонажа
        }

        // Выполняем прыжок
        jump() {
            if (!this.isJumping) {
                this.isJumping = true;
                this.container.classList.add('jumping');
                setTimeout(() => {
                    this.container.classList.remove('jumping');
                    this.isJumping = false;
                }, 300); // Длительность прыжка
            }
        }
    }

    // Основная логика
    (async function main() {
        try {
            const image = await loadImage();
            const container = document.querySelector('.shimeji-container');
            container.appendChild(image);

            const character = new ShimejiCharacter(container);
            character.startMoving();

            // Обработчик кликов
            container.addEventListener('click', () => {
                character.jump();
            });
        } catch(e) {
            console.error('Ошибка:', e.message);
        }
    })();
});