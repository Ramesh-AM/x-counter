import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(prev => prev + 1);
  };

  const handleDecrement = () => {
    setCount(prev => prev - 1);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      {/* ✅ Display */}
      <div style={{ fontSize: '24px', marginBottom: '20px' }}>
        Count: {count}
      </div>

      {/* ✅ Buttons */}
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement} style={{ marginLeft: '10px' }}>
        Decrement
      </button>
    </div>
  );
};

export default Counter;