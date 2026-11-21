import { useState, useEffect } from "react";

function Discriminant() {
  const savedData = JSON.parse(
    localStorage.getItem("discriminantData") || "{}",
  );

  const [a, setA] = useState(savedData.a ?? "");
  const [b, setB] = useState(savedData.b ?? "");
  const [c, setC] = useState(savedData.c ?? "");
  const [discriminant, setDiscriminant] = useState(null);
  const [roots, setRoots] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "discriminantData",
      JSON.stringify({
        a,
        b,
        c,
      }),
    );
  }, [a, b, c]);

  function calculate() {
    const aVal = Number(a);
    const bVal = Number(b);
    const cVal = Number(c);

    if (aVal === 0) {
      setDiscriminant(null);
      setRoots("Коефіцієнт a не може дорівнювати нулю");
      return;
    }

    const d = bVal * bVal - 4 * aVal * cVal;
    setDiscriminant(d);

    if (d < 0) {
      setRoots("Рівняння не має дійсних коренів");
    } else if (d === 0) {
      const x = -bVal / (2 * aVal);
      setRoots(x);
    } else {
      const x1 = (-bVal + Math.sqrt(d)) / (2 * aVal);
      const x2 = (-bVal - Math.sqrt(d)) / (2 * aVal);
      setRoots([x1, x2]);
    }
  }

  return (
    <div className="tool-card discriminant">
      <div className="discriminant-content">
        <h2>Обчислення дискримінанта (D) і коренів квадратного рівняння</h2>

        <p>ax² + bx + c = 0</p>

        <input
          type="number"
          placeholder="Коефіцієнт a"
          value={a}
          onChange={(event) => setA(event.target.value)}
        />

        <input
          type="number"
          placeholder="Коефіцієнт b"
          value={b}
          onChange={(event) => setB(event.target.value)}
        />

        <input
          type="number"
          placeholder="Коефіцієнт c"
          value={c}
          onChange={(event) => setC(event.target.value)}
        />

        <button onClick={calculate}>Обчислити</button>

        <p>
          Дискримінант: <strong>{discriminant ?? ""}</strong>
          {" | "}
          Корені:{" "}
          <strong>{Array.isArray(roots) ? roots.join(", ") : roots}</strong>
        </p>
      </div>
    </div>
  );
}

export default Discriminant;
