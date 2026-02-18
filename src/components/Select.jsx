import "../styles/css/Select.css";

const Select = ({
  label,
  name,
  options,
  value,
  onChange,
  className = ""
}) => {
  return (
    <div className={`select-group ${className}`}>
      <select
        name={name}
        value={value}
        onChange={onChange}
      >
        <option value="" disabled hidden></option>

        {options.map((option) => {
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
