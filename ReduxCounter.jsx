import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from '../redux/counterSlice';
const ReduxCounter= () =>{
    const count = useSelector((state)=> state.counter.value)
    const dispatch = useDispatch()
    const handleIncrement =()=>{
dispatch(increment())
    }
    const handleDecrement=()=>{
        dispatch(decrement())
    }
    return(
        <div className="ReduxCounter">
              {count}
            <button onClick={()=>dispatch(handleIncrement())}>+</button>
            <button onClick={()=>dispatch(handleDecrement())}>-</button>
        </div>
    )
}
export default ReduxCounter;