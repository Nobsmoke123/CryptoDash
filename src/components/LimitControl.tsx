const LimitControl = ({
  limit,
  onLimitChange,
}: {
  limit: number;
  onLimitChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
}) => {
  return (
    <div className="flex flex-row items-center gap-2">
      <label htmlFor="limit" className="text-white text-sm font-semibold">
        Show:
      </label>
      <select
        className="text-white text-sm font-light"
        name="limit"
        id="limit"
        value={limit}
        onChange={onLimitChange}
      >
        <option value="20">20</option>
        <option value="50">50</option>
        <option value="100">100</option>
        <option value="200">200</option>
        <option value="300">300</option>
        <option value="400">400</option>
        <option value="500">500</option>
      </select>
    </div>
  );
};

export default LimitControl;
