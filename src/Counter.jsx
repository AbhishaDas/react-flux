import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from './Store/counterSlice'

function Counter() {
    const count = useSelector((state)=>state.counter.count)
    const dispatch = useDispatch()
  return (
    <div>
        <h1>Counter</h1>

        <p>{count}</p>
        <button onClick={() => dispatch(decrement())}>− Decrement</button>
        <button onClick={() => dispatch(reset())}    className="reset">Reset</button>
        <button onClick={() => dispatch(increment())}>+ Increment</button>
    </div>


  )
}

export default Counter