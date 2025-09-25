import { useState } from "react";
import Count from "./Count";

const Counter = () => {
    const [count, setCount] = useState(0);

    const increaseCount = () => {
        setCount(count + 1);
    };

    const decreaseCount = () => {
        setCount(count - 1);
    };

    return (
        <div className="counter">
            <Count count={count} />
            <div
                style={{
                    display: "flex",
                    gap: "15px",
                }}
            >
                <button className="btn" onClick={decreaseCount}>
                    Decrease
                </button>
                <button className="btn" onClick={increaseCount}>
                    Increase
                </button>
            </div>
        </div>
    );
};
export default Counter;
