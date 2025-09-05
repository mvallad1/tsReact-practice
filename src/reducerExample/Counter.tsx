import { useReducer } from "react"
import { reducer, type State } from "./counterReduer"


const intialState: State = { count: 0 }

const Counter = () => {
    const [state, dispatch] = useReducer(reducer, intialState)
  return (
    <div>
        <h1>Counter: {state.count}</h1>
        <button onClick={() => dispatch({type: 'INCREMENT'})}>Increment</button>
        <button onClick={() => dispatch({type: 'DECREMENT'})}>Decrement</button>
    </div>
  )
}

export default Counter