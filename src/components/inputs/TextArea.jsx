const TextArea = ({ label, name, value, onChange, required = false }) => {
  return (
    <div>
      <label htmlFor="de" className="block font-semibold">
        {label}
      </label>
      <textarea
        type="text"
        
        value={value}
        name={name}
        onChange={onChange}
        className="w-full p2 border rounded-lg"
        required={required}
      ></textarea>
    </div>
  );
};

export default TextArea;
