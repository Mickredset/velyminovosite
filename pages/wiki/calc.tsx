import { useState } from "react";
import "./wiki.css";

export default function CalcCellar() {
  const [length, setLength] = useState("2");
  const [width, setWidth] = useState("1.5");
  const [height, setHeight] = useState("1.8");
  const [wallThickness, setWallThickness] = useState("8");
  const [shelves, setShelves] = useState("0");
  const [ventilation, setVentilation] = useState(false);
  const [installation, setInstallation] = useState(false);

  const l = Math.max(0, Number(length) || 0);
  const w = Math.max(0, Number(width) || 0);
  const h = Math.max(0, Number(height) || 0);
  const shelfCount = Math.max(0, Number(shelves) || 0);

  const pricePerM3 = 25000;
  const shelfPrice = 2500;
  const ventilationPrice = 7000;
  const installationPrice = 25000;

    const thicknessMultipliers: Record<string, number> = {
    "5": 0.9,
    "8": 1,
    "10": 1.15,
    "12": 1.3
    };


  const volume = l * w * h;
  const thicknessMultiplier = thicknessMultipliers[wallThickness] || 1;

  const total = Math.max(
    0,
    Math.round(
      volume * pricePerM3 * thicknessMultiplier +
      shelfCount * shelfPrice +
      (ventilation ? ventilationPrice : 0) +
      (installation ? installationPrice : 0)
    )
  );

  return (
    <div className="calc-cellar">
      <h2>Калькулятор стоимости пластикового погреба</h2>

      <div className="calc-cellar-grid">
        <label>
          <span>Длина, м</span>
          <input
            type="number"
            min="0"
            step="0.1"
            value={length}
            onChange={(event) => setLength(event.target.value)}
          />
        </label>

        <label>
          <span>Ширина, м</span>
          <input
            type="number"
            min="0"
            step="0.1"
            value={width}
            onChange={(event) => setWidth(event.target.value)}
          />
        </label>

        <label>
          <span>Высота, м</span>
          <input
            type="number"
            min="0"
            step="0.1"
            value={height}
            onChange={(event) => setHeight(event.target.value)}
          />
        </label>

        <label>
          <span>Толщина стенок</span>
          <select
            value={wallThickness}
            onChange={(event) => setWallThickness(event.target.value)}
          >
            <option value="5">5 мм</option>
            <option value="8">8 мм</option>
            <option value="10">10 мм</option>
            <option value="12">12 мм</option>
          </select>
        </label>

        <label>
          <span>Количество полок</span>
          <input
            type="number"
            min="0"
            step="1"
            value={shelves}
            onChange={(event) => setShelves(event.target.value)}
          />
        </label>

        <label className="calc-cellar-checkbox">
          <input
            type="checkbox"
            checked={ventilation}
            onChange={(event) => setVentilation(event.target.checked)}
          />
          <span>Добавить вентиляцию</span>
        </label>

        <label className="calc-cellar-checkbox">
          <input
            type="checkbox"
            checked={installation}
            onChange={(event) => setInstallation(event.target.checked)}
          />
          <span>Добавить монтаж</span>
        </label>
      </div>

      <div className="calc-cellar-result">
        <p>Объем погреба: {volume.toFixed(2)} м³</p>
        <p className="calc-cellar-total">
          Итоговая стоимость: {total.toLocaleString("ru-RU")} руб.
        </p>
      </div>
    </div>
  );
}