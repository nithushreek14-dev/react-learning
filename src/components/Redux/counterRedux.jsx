import { useDispatch, useSelector } from "react-redux";
import { handleDecrease, handleIncrease } from "./counterSlice";



const CounterRedux =() => {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.count);
  const timer = useSelector ((state) => state.counter.timer);

  return (
    <div>
      <h2>{count}</h2>
      <h2>{timer}</h2>

      <button onClick={() => dispatch(handleIncrease)}>increase</button>
      <button onClick={() => dispatch(handleDecrease)}>Decrease</button>
    </div>
  )
}
export default CounterRedux
