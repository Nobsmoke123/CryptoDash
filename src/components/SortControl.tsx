const SortControl = ({
  sortBy,
  onSortChange,
}: {
  sortBy: string;
  onSortChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}) => {
  return (
    <div className="flex flex-row items-center gap-2">
      <label htmlFor="sort" className="text-sm text-white font-semibold">
        Sort By:
      </label>
      <select
        name="sort"
        id="sort"
        value={sortBy}
        className="text-white text-sm"
        onChange={onSortChange}
      >
        <option value="market_cap_asc">Market Cap (Low to High)</option>
        <option value="market_cap_desc">Market Cap (High to Low)</option>
        <option value="volume_asc">Volume (Low to High)</option>
        <option value="volume_desc">Volume (High to Low)</option>
        <option value="price_asc">Price (Low to High)</option>
        <option value="price_desc">Price (High to Low)</option>
        <option value="change_asc">24hr Change (Low to High)</option>
        <option value="change_desc">24hr Change (High to Low)</option>
      </select>
    </div>
  );
};

export default SortControl;
