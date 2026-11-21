import { useState, useEffect } from "react";

function Calculator() {
  const savedData = JSON.parse(localStorage.getItem("calculatorData") ?? "{}");

  const [firstNumber, setFirstNumber] = useState(savedData.firstNumber ?? "");
  const [secondNumber, setSecondNumber] = useState(
    savedData.secondNumber ?? "",
  );
  const [operation, setOperation] = useState(savedData.operation ?? "+");

  const [result, setResult] = useState(null);
  useEffect(() => {
    localStorage.setItem(
      "calculatorData",
      JSON.stringify({
        firstNumber,
        secondNumber,
        operation,
      }),
    );
  }, [firstNumber, secondNumber, operation]);

  function calculate() {
    const a = Number(firstNumber);
    const b = Number(secondNumber);

    let answer;

    switch (operation) {
      case "+":
        answer = a + b;
        break;

      case "-":
        answer = a - b;
        break;

      case "*":
        answer = a * b;
        break;

      case "/":
        if (b === 0) {
          setResult("На нуль ділити не можна!");
          return;
        }
        answer = a / b;
        break;

      default:
        answer = "Невідома операція";
    }

    setResult(answer);
  }

  return (
    <div className="tool-card calculator">
      <h2>Математичний калькулятор</h2>

      <input
        type="number"
        placeholder="Перше число"
        value={firstNumber}
        onChange={(event) => setFirstNumber(event.target.value)}
      />

      <select
        value={operation}
        onChange={(event) => setOperation(event.target.value)}
      >
        <option value="+">Додавання (+)</option>
        <option value="-">Віднімання (-)</option>
        <option value="*">Множення (*)</option>
        <option value="/">Ділення (/)</option>
      </select>

      <input
        type="number"
        placeholder="Друге число"
        value={secondNumber}
        onChange={(event) => setSecondNumber(event.target.value)}
      />

      <button onClick={calculate}>Обчислити</button>

      <p>Результат: {result !== null ? result : ""}</p>
    </div>
  );
}

export default Calculator;
