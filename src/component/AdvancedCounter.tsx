import { useState } from "react";

const AdvancedCounter = () => {
  const [count, setCount] = useState(0);

  return (
    <section>
      <h2>Counter</h2>
      <p>Current Count: {count}</p>

      <button type="button" onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button type="button" onClick={() => setCount(count - 1)}>
        Decrement
      </button>
    </section>
  );
};

export default AdvancedCounter;