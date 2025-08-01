import { useEffect, useState } from "react";

type StepDirection = "increase" | "decrease";

export default function Counter() {
  const [count, setCount] = useState<number>(
    Number(localStorage.getItem("count")) || 0
  );

  const [history, setHistory] = useState<number[]>([count]);

  const [stepValue, setStepValue] = useState<number>(1);

  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [loadPage, setLoadPage] = useState<boolean>(true);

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
    if (history[history.length - 1] != count && !loadPage)
      setHistory((history) => [...history, count]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);


  useEffect(() => {
    setLoadPage(false);
  }, [])

  //save to local storage
  useEffect(() => {
    setIsSaving(true);
    const saveTimeout = setTimeout(() => {
      localStorage.setItem("count", count.toString());
      setIsSaving(false);
    }, 500);

    return () => {
      clearTimeout(saveTimeout);
    };
  }, [count]);

  //history list
  const historyList = () => {
    return history.map((item, i) => <li key={i}>{item}</li>);
  };

  //rest page..ternary operator creates [0] if count is already 0
  const reset = () => {
    setCount(0);
    setHistory((count===0)? [0]:[]);
  };

  //prevent arrow keys from editting step input field
  const preventArrowKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") e.preventDefault();
  };

  //add event listener for arrow key
  useEffect(() => {
    const handleArrowKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp") changeCount("increase");
      else if (e.key === "ArrowDown") changeCount("decrease");
    };

    document.addEventListener("keydown", handleArrowKey);
    return () => {
      document.removeEventListener("keydown", handleArrowKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepValue]);

  return (
    <>
      <div>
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
          onKeyDown={preventArrowKey}
          onChange={changeStepValue}
          min="1"
        />
        {isSaving ? <p>saving to local storage</p> : <p>Changes saved.</p>}
        <div>
          Count History:
          <ul>{historyList()}</ul>
        </div>
        <footer>
          <p>Use ArrowUp to increment and ArrowDown to decrement</p>
        </footer>
      </div>
    </>
  );
}
