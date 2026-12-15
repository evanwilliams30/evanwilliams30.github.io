let highScore = 1;
let roundNumber = 1;
let graceTimer = 0;
let waitingForNextRound = false;
let gameStarted = false;
let gameOver = false;

let enemies = [
  { x: 220, y: 225 },
  { x: 80, y: 225 },
  { x: 350, y: 225 },
];

let enemyX = 240;
let enemyY = 225;
let gameTimer = 0;
let timer = 0;
let enemyBulletX = enemyX + 5;
let enemyBulletY = 120;
let originY = 215;
let originX = 250;
let startX = 230234234;
let startY = 25532423;
let startX1 = 210000;
let startY1 = 21030000;

function setup() {
  createCanvas(400, 400);
  describe("A 400 by 400 pixel gray canvas.");
}

function draw() {
  background(220);

  if (!gameStarted) {
    fill("black");
    textAlign(CENTER, CENTER);
    textSize(32);
    text("jet game", width / 2, height / 2, -30);
    textSize(18);
    text("press any key to start", width / 2, height / 1.5, 120);
    return;
  }

  fill("black");
  textSize(16);
  textAlign(LEFT, TOP);
  text("Round: " + roundNumber, 10, 10);

  if (gameOver) {
    textAlign(CENTER, CENTER);
    textSize(18);
    text("Game over!", width / 2, height / 2 - 40);
    text("You died on round " + roundNumber, width / 2, height / 2);
    text("High score: round " + highScore, width / 2, height / 2 + 30);
    text("Press r to try again.", width / 2, height / 2 + 60);
    return;
  }

  if (waitingForNextRound) {
    graceTimer--;

    fill("black");
    textAlign(CENTER, CENTER);
    textSize(24);
    text("Next round in " + ceil(graceTimer / 60), width / 2, height / 2);

    if (graceTimer <= 0) {
      roundNumber++;
      waitingForNextRound = false;
      enemies = [
        { x: 220, y: 225 },
        { x: 80, y: 225 },
        { x: 350, y: 225 },
      ];
      enemyBulletY = 120;
      timer = 0;
    }

    return;
  }

  startY -= 35;
  startY1 -= 35;

  push();
  fill("red");
  rect(startX, startY, 2, 30);
  rect(startX1, startY1, 2, 30);
  pop();

  // Move the player
  if (keyIsDown(UP_ARROW)) originY -= 4;
  if (keyIsDown(RIGHT_ARROW)) originX += 4;
  if (keyIsDown(LEFT_ARROW)) originX -= 4;
  if (keyIsDown(DOWN_ARROW)) originY += 4;

  // Guns
  push();
  fill("black");
  rect(originX - 20, originY + 40, 2, 30);
  rect(originX + 18, originY + 40, 2, 30);
  pop();

  // Fuselage
  push();
  fill(70);
  rect(originX - 12, originY + 35, 5, 30);
  rect(originX + 7, originY + 35, 5, 15);
  pop();

  // Wings
  push();
  fill("grey");
  triangle(originX, originY + 35, originX, originY + 85, originX + 50, originY + 95);
  triangle(originX, originY + 35, originX, originY + 85, originX - 50, originY + 95);
  pop();

  // Body
  push();
  fill("grey");
  rect(originX - 7, originY + 35, 14, 80);
  pop();

  // Tail
  push();
  fill("grey");
  triangle(originX + 5, originY + 115, originX + 5, originY + 95, originX + 25, originY + 120);
  triangle(originX - 5, originY + 115, originX - 5, originY + 95, originX - 25, originY + 120);
  pop();

  // Nose
  push();
  fill("grey");
  triangle(originX + 7, originY + 35, originX - 7, originY + 35, originX, originY);
  pop();

  // Cockpit
  push();
  fill("blue");
  ellipse(originX, originY + 35, 10, 20);
  pop();

  if (dist(startX, startY, enemyX + 70, enemyY - 150) < 25) {
    enemyX = 500;
  }

  if (dist(startX, startY, enemyX - 30, enemyY - 150) < 25) {
    enemyX = 500;
  }

  gameTimer++;
  timer++;

  // Enemy bullets
  if (timer > 100) {
    enemyBulletY += 5;
    fill("orange");

    for (let enemy of enemies) {
      rect(enemy.x, enemyBulletY, 4, 12);

      if (
        enemy.x < originX + 25 &&
        enemy.x + 4 > originX - 25 &&
        enemyBulletY < originY + 120 &&
        enemyBulletY + 12 > originY
      ) {
        gameOver = true;

        if (roundNumber > highScore) {
          highScore = roundNumber;
        }
      }
    }
  }

  if (enemyBulletY > 400) {
    enemyBulletY = 120;
    enemyBulletX = enemyX;
    timer = 0;
  }

  // Keep the player in bounds
  if (originX > 350) originX -= 10;
  if (originX < 50) originX += 10;
  if (originY > 285) originY -= 10;
  if (originY < 120) originY += 10;

  // Move and draw enemies
  for (let enemy of enemies) {
    if (timer > 10) {
      enemy.y += random(-0.1, 0.1);
      enemy.x += random(-3, 3);
    }

    if (
      dist(startX, startY, enemy.x, enemy.y - 150) < 25 ||
      dist(startX1, startY1, enemy.x, enemy.y - 150) < 25
    ) {
      enemy.x = 500000;
    }

    if (enemy.x > 370) enemy.x -= 10;
    if (enemy.x < 50) enemy.x += 10;

    push();
    fill("red");
    rect(enemy.x - 7, enemy.y - 205, 14, 90);

    triangle(
      enemy.x - 5, enemy.y - 125,
      enemy.x - 5, enemy.y - 175,
      enemy.x - 50, enemy.y - 175
    );

    triangle(
      enemy.x + 5, enemy.y - 125,
      enemy.x + 5, enemy.y - 175,
      enemy.x + 50, enemy.y - 175
    );

    triangle(
      enemy.x - 5, enemy.y - 185,
      enemy.x - 5, enemy.y - 205,
      enemy.x - 25, enemy.y - 210
    );

    triangle(
      enemy.x + 5, enemy.y - 185,
      enemy.x + 5, enemy.y - 205,
      enemy.x + 25, enemy.y - 210
    );

    fill("black");
    triangle(
      enemy.x - 6, enemy.y - 115,
      enemy.x + 6, enemy.y - 115,
      enemy.x, enemy.y - 105
    );

    fill("blue");
    ellipse(enemy.x, enemy.y - 130, -13, 20);
    pop();
  }

  // Keep enemies from overlapping
  for (let i = 0; i < enemies.length; i++) {
    for (let j = i + 1; j < enemies.length; j++) {
      let a = enemies[i];
      let b = enemies[j];
      let gap = b.x - a.x;

      if (abs(gap) < 100) {
        let moveAmount = (100 - abs(gap)) / 2;

        if (gap >= 0) {
          a.x -= moveAmount;
          b.x += moveAmount;
        } else {
          a.x += moveAmount;
          b.x -= moveAmount;
        }
      }
    }
  }

  // Start the next round when all enemies are defeated
  if (enemies.every((enemy) => enemy.x > 400)) {
    waitingForNextRound = true;
    graceTimer = 180;
  }
}

function keyPressed() {
  if (!gameStarted) {
    gameStarted = true;
    return;
  }

if (gameOver) {
  if (key === "r" || key === "R") {
    restartGame();
  }
  return;
}

  if (key === " ") {
    startX = originX + 18;
    startY = originY + 30;
    startX1 = originX - 20;
    startY1 = originY + 30;
  }
}

function restartGame() {
  roundNumber = 1;
  graceTimer = 0;
  waitingForNextRound = false;
  gameOver = false;
  originX = 250;
  originY = 215;
  enemies = [
    { x: 220, y: 225 },
    { x: 80, y: 225 },
    { x: 350, y: 225 },
  ];
  gameTimer = 0;
  timer = 0;
  enemyBulletY = 120;
  startX = -100;
  startY = -100;
  startX1 = -100;
  startY1 = -100;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
