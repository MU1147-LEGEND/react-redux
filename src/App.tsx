import Counter from "./components/Counter";
import Stats from "./components/Stats";

const App = () => {

    return (
        <>
            <div className="wrapper">
                <h1>Counter</h1>

                <div className="counters">
                    <Counter />
                    <Counter />
                </div>

                <Stats totalCount={10} />
            </div>
        </>
    );
};
export default App;
