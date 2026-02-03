const TextInput = ({ label, name, value, onChange, required = false }) => {
  return (
    <div>
      <label htmlFor="ti" className="block font-semibold">
        {label}
      </label>
      <input
        type="text"
        value={value}
        name={name}
        onChange={onChange}
        className="w-full p2 border rounded-lg"
        required= {required}
      />
    </div>
  );
};

export default TextInput;
