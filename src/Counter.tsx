import { useEffect, useState } from "react";

type StepDirection = "increase" | "decrease";

export default function Counter() {
  const [count, setCount] = useState<number>(0);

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
  }, [count]);

  return (
    <>
      <div>
        <p>Counter</p>
        <p>Current Count: {count}</p>
      </div>
      <div>
        <button>Decrement</button>
        <button>Increment</button>
        <button>Reset</button>
      </div>
      <div>
        <p>Loading...</p>
      </div>
      <div>
        Count History:
      </div>
    </>
  );
}
