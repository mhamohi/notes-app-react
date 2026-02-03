const SelectInput = ({ label, name, value, onChange, options }) => {
  return (
    <div>
      <label htmlFor="pr" className="block font-semibold">
        {label}
      </label>
      <select
        type="text"
        value={value}
        name={name}
        onChange={onChange}
        className="w-full p2 border rounded-lg"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  );
};

export default SelectInput;
