import "../styles/css/Select.css";

const Select = ({ label, name, options, className = "" }) => {
  return (
    <div className={`select-group ${className}`}>
      <select name={name} defaultValue="" required>
        <option value="" disabled hidden></option>

        {options.map((option, index) => {
          const isObject = typeof option === "object";

          return (
            <option
              key={isObject ? option.abbreviation : option}
              value={isObject ? option.abbreviation : option}
            >
              {isObject ? option.name : option}
            </option>
          );
        })}
      </select>

      <label>{label}</label>
    </div>
  );
};

export default Select;

