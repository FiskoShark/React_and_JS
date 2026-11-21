import { useState, useEffect } from "react";

function RockPaperScissors() {
  const [playerChoice, setPlayerChoice] = useState(
    localStorage.getItem("rpsPlayerChoice") || "",
  );
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");

  useEffect(() => {
    localStorage.setItem("rpsPlayerChoice", playerChoice);
  }, [playerChoice]);

  const choices = ["Камінь", "Ножиці", "Папір"];

  function playGame() {
    if (!playerChoice) {
      setResult("Спочатку обери свій варіант!");
      return;
    }

    const randomIndex = Math.floor(Math.random() * choices.length);
    const computer = choices[randomIndex];
    setComputerChoice(computer);

    if (playerChoice === computer) {
      setResult("Нічия!");
    } else if (
      (playerChoice === "Камінь" && computer === "Ножиці") ||
      (playerChoice === "Ножиці" && computer === "Папір") ||
      (playerChoice === "Папір" && computer === "Камінь")
    ) {
      setResult("Ти переміг! 🎉");
    } else {
      setResult("Комп'ютер переміг! 🤖");
    }
  }

  return (
    <div className="tool-card rock-paper-scissors">
      <h2>Камінь, ножиці, папір</h2>

      <div className="choices">
        {/* prettier-ignore */}
        <button className={playerChoice === "Камінь" ? "selected" : ""}
          onClick={() => setPlayerChoice("Камінь")}>🪨
        </button>

        {/* prettier-ignore */}
        <button className={playerChoice === "Ножиці" ? "selected" : ""}
          onClick={() => setPlayerChoice("Ножиці")}>✂️
        </button>

        {/* prettier-ignore */}
        <button className={playerChoice === "Папір" ? "selected" : ""}
          onClick={() => setPlayerChoice("Папір")}>📄
        </button>
      </div>
      <p>Твій вибір: {playerChoice || "Ще не обрано"}</p>
      <button className="play-button" onClick={playGame}>
        Грати!
      </button>

      <p>Вибір комп'ютера: {computerChoice || "Очікуємо гру"}</p>
      <p>Результат: {result}</p>
    </div>
  );
}

export default RockPaperScissors;
