import { useState } from "react";
import Counter from "./components/Counter";
import Stats from "./components/Stats";

const initialCounters = [
    {
        id: 1,
        value: 0,
    },
    {
        id: 2,
        value: 0,
    },
];

const App = () => {
    const [counters, setCounters] = useState(initialCounters);

    const handleIncreament = (counterId: number) => {
        const modCounters = counters.map((initCounter) => {
            if (initCounter.id === counterId) {
                return {
                    ...initCounter,
                    value: initCounter.value++,
                };
            }
            return initCounter;
        });
        setCounters(modCounters);
    };

    const handleDecreament = (counterId: number) => {
        const modCounters = counters.map((initCounter) => {
            if (initCounter.id === counterId) {
                return {
                    ...initCounter,
                    value: initCounter.value--,
                };
            }
            return initCounter;
        });
        setCounters(modCounters);
    };

    const totalCountValue = counters.reduce((prev, curr) => {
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
