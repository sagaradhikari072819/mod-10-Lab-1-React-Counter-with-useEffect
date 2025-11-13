import React, { useState, useEffect } from "react";


function Counter() {
  
   const [stepValue, setStepValue] = useState(1);

  const [count, setCount] = useState<number>(() => {
    // if count exist load it from localstorage
    const saved = localStorage.getItem("count");
    
    return saved ? JSON.parse(saved) : 0;
   
  });

  const [historyTracking, setHistoryTracking] = useState<number[]>([count]);

  useEffect(() => {
    setHistoryTracking((prevCountHistory) => {
      if (prevCountHistory.at(-1) === count) return prevCountHistory;
      return [...prevCountHistory, count];
    }); console.log('Is this old value, No...', count); 
  }, [count]);

  // auto save
  useEffect(() => {
    //const controller = new AbortController(); this really is not necessary in this case

    //async save
    const timeout = setTimeout(() => {
      // if (!controller.signal.aborted) {        
      //   localStorage.setItem("count", JSON.stringify(count));
      //   console.log('count saved');
      // }
      localStorage.setItem("count", JSON.stringify(count));
    }, 300); // delay 300ms to avoid rapid saves

    // Cleanup runs if count changes before save completes
    return () => {
      //controller.abort(); // cancel save
      clearTimeout(timeout);
    };
  }, [count]);


  //Keyboard support: ArrowUp / ArrowDown
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowUp") {
        setCount(prev => prev + stepValue);
      } else if (event.key === "ArrowDown") {
        setCount(prev => prev - stepValue);
      }
    };

    // Add listener on mount
    document.addEventListener("keydown", handleKeyDown);

    // Clean up on unmount
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [stepValue]); 


  function incrementHandle() {
    setCount(prevCount => prevCount + stepValue);
    console.log('Is this old value, Yes...', count); //this logs the old value
  }

  function decrementHandle() {
    setCount(prevCount => prevCount - stepValue);    
    console.log(count);
  }

  function resetHandle() {
    setCount(0);
    setHistoryTracking([0]);
    console.log(count);
  }

  function handleStepValue(e: React.ChangeEvent<HTMLInputElement>) {
    setStepValue(Number(e.target.value));

  }

  return (
    <div className="counter-container">
      <h2>Counter</h2>
      <h2 className="count-display">Current Count: {count}</h2>
      <div className="button-group">
        <button className="bg-sky-500 hover:bg-sky-700" onClick={decrementHandle}>Decreament</button>
        <button onClick={incrementHandle}>Increament</button>
        <button className="reset-btn" onClick={resetHandle}>Reset</button>
       
      </div>

      <label className="step-control">
        Step Value:
        <input type="number" value={stepValue} onChange={handleStepValue} min="1"/>
      </label>

      <div>Changes saved.</div>
      <div className="history">
        <p>Count History:</p>
        <ul>
        {historyTracking.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
        </ul>
      </div>

      <span>Use ArrowUp to increment and ArrowDown to decrement. </span>
      
    </div>
  );
}

export default Counter;