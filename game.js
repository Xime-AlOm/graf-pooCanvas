// Canvas setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Clase Ball (Pelota)
class Ball {
  constructor(x, y, radius, speedX, speedY, color) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.speedX = speedX;
    this.speedY = speedY;
    this.color = color;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.closePath();
  }

  move() {
    this.x += this.speedX;
    this.y += this.speedY;

    // Rebote en bordes superior/inferior
    if (this.y - this.radius <= 0 || this.y + this.radius >= canvas.height) {
      this.speedY = -this.speedY;
    }
  }

  reset() {
    this.x = canvas.width / 2;
    this.y = canvas.height / 2;
    this.speedX = -this.speedX;
  }
}

// Clase Paddle (Paleta)
class Paddle {
  constructor(x, y, width, height, color) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.color = color;
    this.speed = 4;
  }

  draw() {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.width, this.height);
  }

  autoMove(ball) {
    if (ball.y < this.y + this.height / 2) {
      this.y -= this.speed;
    } else if (ball.y > this.y + this.height / 2) {
      this.y += this.speed;
    }
  }
}

// Clase Game
class Game {
  constructor() {
    // Crear múltiples pelotas con colores, tamaños y velocidades distintos
    this.balls = [
      new Ball(canvas.width / 2, canvas.height / 2, 10, 3, 2, "white"),
      new Ball(canvas.width / 2, canvas.height / 2, 14, -2, 3, "turquoise"),
      new Ball(canvas.width / 2, canvas.height / 2, 8, 4, -3, "orange"),
      new Ball(canvas.width / 2, canvas.height / 2, 12, -3, -2, "purple"),
      new Ball(canvas.width / 2, canvas.height / 2, 16, 2, -4, "pink")
    ];

    // Paletas automáticas
    this.paddle1 = new Paddle(0, canvas.height / 2 - 75, 10, 150, "green"); // Más larga
    this.paddle2 = new Paddle(canvas.width - 10, canvas.height / 2 - 50, 10, 100, "red");
  }

  draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    this.balls.forEach(ball => ball.draw());
    this.paddle1.draw();
    this.paddle2.draw();
  }

  update() {
    this.balls.forEach(ball => {
      ball.move();

      // Colisiones con paleta 1 (verde)
      if (ball.x - ball.radius <= this.paddle1.x + this.paddle1.width &&
          ball.y >= this.paddle1.y &&
          ball.y <= this.paddle1.y + this.paddle1.height) {
        ball.speedX = -ball.speedX;
      }

      // Colisiones con paleta 2 (roja)
      if (ball.x + ball.radius >= this.paddle2.x &&
          ball.y >= this.paddle2.y &&
          ball.y <= this.paddle2.y + this.paddle2.height) {
        ball.speedX = -ball.speedX;
      }

      // Reinicio si sale de los lados
      if (ball.x - ball.radius <= 0 || ball.x + ball.radius >= canvas.width) {
        ball.reset();
      }
    });

    // Ambas paletas automáticas
    this.paddle1.autoMove(this.balls[0]); // verde sigue a la primera pelota
    this.paddle2.autoMove(this.balls[0]); // roja también sigue a la primera pelota
  }

  run() {
    const gameLoop = () => {
      this.update();
      this.draw();
      requestAnimationFrame(gameLoop);
    };
    gameLoop();
  }
}

// Iniciar juego
const game = new Game();
game.run();
