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
    const value =
      Number(event.target.value) < 1 ? 1 : Number(event.target.value);
    setStepValue(value);
  };

  //update history
  useEffect(() => {
    if (history[history.length - 1] != count && !loadPage)
      setHistory((history) => [...history, count]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  useEffect(() => {
    setLoadPage(false);
  }, []);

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
    return history.map((item, i) => <li key={i} className="border-t border-gray-200">{item}</li>);
  };

  //rest page..ternary operator creates [0] if count is already 0
  const reset = () => {
    setCount(0);
    setHistory(count === 0 ? [0] : []);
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
      <div className="flex flex-col items-center gap-5 border border-solid rounded-md border-gray-400 p-4">
        <h1>Counter</h1>
        <h2 className="font-semibold text-3xl">
          Current Count: <span className="font-bold">{count}</span>
        </h2>
        <div className="flex gap-10">
          <button
            className="shadow-md w-25 rounded-md bg-red-100 dark:bg-red-800"
            onClick={() => changeCount("decrease")}
          >
            Decrement
          </button>
          <button
            className="shadow-md w-25 rounded-md bg-green-100 dark:bg-green-800"
            onClick={() => changeCount("increase")}
          >
            Increment
          </button>
          <button
            className="shadow-md w-25 rounded-md bg-red-600 text-white"
            onClick={reset}
          >
            Reset
          </button>
        </div>
        <div className="flex flex-row">
          <p>step value: </p>
          <input
            className="w-12 text-center"
            type="number"
            value={Number(stepValue)}
            onKeyDown={preventArrowKey}
            onChange={changeStepValue}
            min={1}
          />
        </div>
        {isSaving ? <p className="italic">saving to local storage...</p> : <p className="italic">Changes saved.</p>}
        <div className="self-start w-full leading-8">
          Count History:
          <ul className="h-50 overflow-auto">{historyList()}</ul>
        </div>
        <footer>
          <p>Use ArrowUp to increment and ArrowDown to decrement</p>
        </footer>
      </div>
    </>
  );
}
