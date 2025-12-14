import { useState, useEffect } from "react";

const AdvancedCounter = () => {
  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem("count");
    return saved ? Number(saved) : 0;
  });

  const [history, setHistory] = useState<number[]>([]);

  useEffect(() => {
    localStorage.setItem("count", count.toString());
  }, [count]);

  const handleIncrement = () => {
    const newCount = count + 1;
    setCount(newCount);
    setHistory([...history, newCount]);
  };

  const handleDecrement = () => {
    const newCount = count - 1;
    setCount(newCount);
    setHistory([...history, newCount]);
  };

  const handleReset = () => {
    setCount(0);
    setHistory([]);
    localStorage.setItem("count", "0");
  };

  return (
    <section>
      <h2>Counter</h2>
      <p>Current Count: {count}</p>

      <button type="button" onClick={handleIncrement}>
        Increment
      </button>

      <button type="button" onClick={handleDecrement}>
        Decrement
      </button>

      <button type="button" onClick={handleReset}>
        Reset
      </button>

      <h3>History</h3>

      {history.length === 0 ? (
        <p>No history yet.</p>
      ) : (
        <ul>
          {history.map((value, index) => (
            <li key={index}>{value}</li>
          ))}
        </ul>
      )}

    </section>
  );
};

export default AdvancedCounter;
