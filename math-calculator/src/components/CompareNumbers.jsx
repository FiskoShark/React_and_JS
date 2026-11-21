import { useState, useEffect } from "react";

function CompareNumbers() {
  const savedData = JSON.parse(
    localStorage.getItem("compareNumbersData") || "{}",
  );

  const [firstNumber, setFirstNumber] = useState(savedData.firstNumber ?? "");
  const [secondNumber, setSecondNumber] = useState(
    savedData.secondNumber ?? "",
  );
  const [result, setResult] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "compareNumbersData",
      JSON.stringify({
        firstNumber,
        secondNumber,
      }),
    );
  }, [firstNumber, secondNumber]);

  function compare() {
    const a = Number(firstNumber);
    const b = Number(secondNumber);

    if (a > b) {
      setResult(a);
    } else if (b > a) {
      setResult(b);
    } else {
      setResult("Числа рівні");
    }
  }

  return (
    <div className="tool-card compare">
      <h2>Знаходження більшого числа</h2>

      <input
        type="number"
        placeholder="Перше число"
        value={firstNumber}
        onChange={(event) => setFirstNumber(event.target.value)}
      />

      <input
        type="number"
        placeholder="Друге число"
        value={secondNumber}
        onChange={(event) => setSecondNumber(event.target.value)}
      />

      <button onClick={compare}>Порівняти</button>

      <p>Результат: {result !== null ? result : ""}</p>
    </div>
  );
}

export default CompareNumbers;
