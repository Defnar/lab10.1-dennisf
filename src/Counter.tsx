import { useEffect, useState } from "react";

type StepDirection = "increase" | "decrease";

export default function Counter() {
  const [count, setCount] = useState<number>(
    Number(localStorage.getItem("count")) || 0
  );

  const [history, setHistory] = useState<number[]>([0]);

  const [stepValue, setStepValue] = useState<number>(1);

  //change the count
  const changeCount = (stepDirection: StepDirection): void => {
    switch (stepDirection) {
      case "increase":
        setCount((count) => count + stepValue);
        return;
      case "decrease":
        setCount((count) => count - stepValue);
        return;
    }
  };

  //change step value
  const changeStepValue = (stepDirection: StepDirection) => {
    switch (stepDirection) {
      case "increase":
        setStepValue((step) => ++step);
        return;
      case "decrease":
        if (stepValue > 1) setStepValue((step) => --step);
        return;
    }
  };

  //update history
  useEffect(() => {
    setHistory((history) => [...history, count]);
    
    localStorage.setItem("count", count.toString());

  }, [count]);

  return (
    <>
      <div>
        <p>Counter</p>
        <p>Current Count: {count}</p>
      </div>
      <div>
        <button onClick={() => changeCount("decrease")}>Decrement</button>
        <button onClick={() => changeCount("increase")}>Increment</button>
        <button>Reset</button>
      </div>
        <p>step value: {stepValue}</p>
        <p>Loading...</p>
      <div>
        Count History:
      </div>
    </>
  );
}
