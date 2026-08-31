import React, { useEffect, useState } from 'react';
import Greeting from './Greeting';

export default function App() {
  const [name, setName] = useState("Aishwarya");
  const [count, setCount] = useState(0);

  // Auto-increment every second cleanly
  useEffect(() => {
    const timer = setTimeout(() => {
      setCount((prevCount) => prevCount + 1);
    }, 1000);

    return () => clearTimeout(timer); // Cleanup timer on unmount/re-render
  }, [count]);

  const update = () => {
    setName("Chandan");
  };

  const Inc = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const Dec = () => {
    setCount((prevCount) => prevCount - 1);
  };

  const Zero = () => {
    setCount(0);
  };

  return (
    <div>
      <h1>Welcome to {name}</h1>
      <button onClick={update}>change NAme</button>
      <h1>The Count value is {count}</h1>
      <br />
      <button onClick={Inc}>Count is {count} - Increment</button>
      <button onClick={Dec}>Decrement</button>
      <button onClick={Zero}>Reset</button>
    </div>
  );
}