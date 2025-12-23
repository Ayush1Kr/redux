import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from './feature/counter/Slice';

const App = () => {

  const [amount,setAmount] = useState(0);

  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  function handleIncrementClick(){
    dispatch(increment());
  }

  function handleDecrementClick(){
    dispatch(decrement());
  }
  function handleResetclick() {
    dispatch(reset());
  }

  function handleIncByAmount() {
    dispatch(incrementByAmount(amount));
  }

  return (
    <div className='container'>
      <button onClick={handleIncrementClick}> + </button>
      <p>Count:{count}</p>
      <button onClick={handleDecrementClick}>-</button>
      <br />
      <br />
      <button onClick={handleResetclick}>Reset</button>
      <br />
      <br />
      <input type="Number" value={amount} placeholder='Enter Amount' 
      onChange={(e)=> setAmount(e.target.value)} />
      <button onClick={handleIncByAmount}>Incr by Amount</button>
    </div>
  )
}

export default App