
const BOARD_SIZE = 15;

export function generateFood(snake) {
  const freeCells = [];

  for (let y = 0; y < BOARD_SIZE; y++) {
    for (let x = 0; x < BOARD_SIZE; x++) {
      const isOccupied = snake.some(
        (part) => part.x === x && part.y === y
      );

      if (!isOccupied) {
        freeCells.push({ x, y });
      }
    }
  }

  if (freeCells.length === 0) {
    return null;
  }

  const randomIndex = Math.floor(
    Math.random() * freeCells.length
  );

  return freeCells[randomIndex];
}




export function moveSnake(snake, direction, food, testMode = false) {
  const head = snake[0];

  let newHead = {
    x: head.x + direction.x,
    y: head.y + direction.y,
  };

  // Перевірка виходу за межі поля
  const hitWall =
    newHead.x < 0 ||
    newHead.x >= BOARD_SIZE ||
    newHead.y < 0 ||
    newHead.y >= BOARD_SIZE;

  if (hitWall) {
    if (!testMode) {
      return { snake, ateFood: false, gameOver: true };
    }

    // У тестовому режимі переходимо на протилежний край
    newHead = {
      x: (newHead.x + BOARD_SIZE) % BOARD_SIZE,
      y: (newHead.y + BOARD_SIZE) % BOARD_SIZE,
    };
  }

  const ateFood =
    newHead.x === food.x &&
    newHead.y === food.y;

  const nextSnake = ateFood
    ? [newHead, ...snake]
    : [newHead, ...snake.slice(0, -1)];

  // Перевірка зіткнення з власним тілом
  const hitSelf = nextSnake
    .slice(1)
    .some(
      (part) =>
        part.x === newHead.x &&
        part.y === newHead.y
    );

  if (!testMode && hitSelf) {
    return { snake, ateFood: false, gameOver: true };
  }

  return {
    snake: nextSnake,
    ateFood,
    gameOver: false,
  };
}



