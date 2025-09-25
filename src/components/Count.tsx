type countProps = {
    count: number;
};

const Count = ({ count }: countProps) => {
    return <p className="count">{count}</p>;
};
export default Count;
