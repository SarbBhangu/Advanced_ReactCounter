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

  return (
    <section>
      <h2>Counter</h2>
      <p>Current Count: {count}</p>

      <button
        type="button"
        onClick={() => {
          const newCount = count + 1;
          setCount(newCount);
          setHistory([...history, newCount]);
        }}
      >
        Increment
      </button>

      <button
        type="button"
        onClick={() => {
          const newCount = count - 1;
          setCount(newCount);
          setHistory([...history, newCount]);
        }}
      >
        Decrement
      </button>

      <button
        type="button"
        onClick={() => {
          setCount(0);
          setHistory([]);
       }}
      >
      Reset
      </button>

    </section>
  );
};

export default AdvancedCounter;
