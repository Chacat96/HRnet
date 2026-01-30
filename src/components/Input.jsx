import "../styles/css/Input.css";

const Input = ({ label, type = "text", name, value, onChange }) => {
  return (
    <div className="input-group">
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder=" "
        required
      />
      <label>{label}</label>
    </div>
  );
};

export default Input;
