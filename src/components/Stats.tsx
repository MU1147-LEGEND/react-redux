type statsProps = {
    totalCount: number;
};
const Stats = ({ totalCount }: statsProps) => {
    return <div className="stats">Total Count : {totalCount}</div>;
};
export default Stats;
