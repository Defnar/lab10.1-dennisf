import { useEffect, useState } from "react";

type StepDirection = "increase" | "decrease";

export default function Counter() {
  const [count, setCount] = useState<number>(
    Number(localStorage.getItem("count")) || 0
  );

  const [history, setHistory] = useState<number[]>([0]);

  const [stepValue, setStepValue] = useState<number>(1);

  const [isSaving, setIsSaving] = useState<boolean>(false);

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
  const changeStepValue = (
    event: React.ChangeEvent<HTMLInputElement>
  ): void => {
    setStepValue(Number(event.target.value));
  };

  //update history
  useEffect(() => {
    setHistory((history) => [...history, count]);

    localStorage.setItem("count", count.toString());
  }, [count]);

  //history list
  const historyList = () => {
    return history.map((item) => <li key={item}>{item}</li>);
  };

  //rest page
  const reset = () => {
    setHistory([]);
    setCount(0);
  };

  return (
    <>
      <div>
        <p>Counter</p>
        <p>Current Count: {count}</p>
      </div>
      <div>
        <button onClick={() => changeCount("decrease")}>Decrement</button>
        <button onClick={() => changeCount("increase")}>Increment</button>
        <button onClick={reset}>Reset</button>
      </div>
      <p>step value: </p>
      <input
        type="number"
        value={stepValue}
        onChange={changeStepValue}
        min="1"
      />
      <p>Loading...</p>
      <div>
        Count History:
        <ul>{historyList()}</ul>
      </div>
      <footer>
        <p>Use ArrowUp to increment and ArrowDown to decrement</p>
      </footer>
    </>
  );
}
