import Count from "./Count";

type CounterProps = {
    increment: () => void;
    decrement: () => void;
    count: number;
};

const Counter = ({ count, increment, decrement }: CounterProps) => {
    return (
        <div className="counter">
            <Count count={count} />
            <div
                style={{
                    display: "flex",
                    gap: "15px",
                }}
            >
                <button className="btn" onClick={decrement}>
                    Decrease
                </button>
                <button className="btn" onClick={increment}>
                    Increase
                </button>
            </div>
        </div>
    );
};
export default Counter;
