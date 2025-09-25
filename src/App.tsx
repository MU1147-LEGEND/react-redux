import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./app/store";
import Counter from "./components/Counter";
import {
    decrement,
    increment,
} from "./components/features/counters/countersSlice";
import Stats from "./components/Stats";

const App = () => {
    const counters = useSelector((state: RootState) => state.counters);
    const dispatch: AppDispatch = useDispatch();

    const handleIncreament = (counterId: number) => {
        dispatch(increment(counterId));
    };

    const handleDecreament = (counterId: number) => {
        dispatch(decrement(counterId));
    };

    const totalCountValue = counters.reduce((prev: number, curr) => {
        return prev + curr.value;
    }, 0);

    return (
        <>
            <div className="wrapper">
                <h1>Counter</h1>

                <div className="counters">
                    {counters.map((counter) => (
                        <Counter
                            key={counter.id}
                            count={counter.value}
                            increment={() => handleIncreament(counter.id)}
                            decrement={() => handleDecreament(counter.id)}
                        />
                    ))}
                </div>

                <Stats totalCount={totalCountValue} />
            </div>
        </>
    );
};
export default App;
