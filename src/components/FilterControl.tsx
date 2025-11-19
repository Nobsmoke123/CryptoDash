const FilterControl = ({
  filter,
  onFilterChange,
}: {
  filter: string;
  onFilterChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  return (
    <input
      type="text"
      id="filter"
      name="filter"
      className="rounded-md text-sm bg-stone-900 text-gray-300 font-light grow p-2"
      value={filter}
      placeholder="Filter coins by name or symbol."
      onChange={onFilterChange}
    />
  );
};

export default FilterControl;
