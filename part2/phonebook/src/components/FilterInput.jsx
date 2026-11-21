const FilterInput = ({ name, onChange }) => (
  <div>
    <input
      className="border-2 rounded-2xl p-3"
      placeholder="Search Person"
      value={name}
      onChange={onChange}
    />
  </div>
);

export default FilterInput;
