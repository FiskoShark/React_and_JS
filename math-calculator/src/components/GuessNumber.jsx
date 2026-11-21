import { useState } from "react";

function GuessNumber() {
  const [difficulty, setDifficulty] = useState("10");
  const [secretNumber, setSecretNumber] = useState(null);
  const [attempts, setAttempts] = useState(0);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");

  function startGame() {
    const maxNumber = Number(difficulty);
    const randomNumber = Math.floor(Math.random() * maxNumber) + 1;

    setSecretNumber(randomNumber);
    setAttempts(0);
  }

  function checkGuess() {
    const playerGuess = Number(guess);

    if (playerGuess < secretNumber) {
      setMessage("Моє число більше! ⬆️");
    } else if (playerGuess > secretNumber) {
      setMessage("Моє число менше! ⬇️");
    } else {
      setMessage("Правильно! Ти вгадав! 🎉");
    }

    setAttempts(attempts + 1);
  }

  function resetGame() {
    setSecretNumber(null);
    setGuess("");
    setAttempts(0);
    setMessage("");
  }

  return (
    <div className="tool-card guess-number">
      <h2>Вгадай число</h2>

      <p>Обери складність:</p>

      <div className="guess-layout">
        <div className="guess-inputs">
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="10">1–10 (легко)</option>
            <option value="50">1–50 (середньо)</option>
            <option value="100">1–100 (складно)</option>
          </select>

          <input
            type="number"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="Введи число"
          />
        </div>

        <div className="guess-actions">
          <button onClick={startGame}>Почати гру</button>
          <button onClick={checkGuess}>Перевірити</button>
          <button onClick={resetGame}>Скинути</button>
        </div>
      </div>

      {secretNumber !== null && <p>Я загадав число від 1 до {difficulty}!</p>}

      <p>{message}</p>
      <p>Кількість спроб: {attempts}</p>
    </div>
  );
}

export default GuessNumber;
