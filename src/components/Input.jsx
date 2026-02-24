import { forwardRef } from "react";
import "../styles/css/Input.css";

const Input = forwardRef(
  ({ label, type = "text", name, value, onChange, onClick, readOnly }, ref) => {
    return (
      <div className="input-group">
        <input
          ref={ref}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          onClick={onClick}
          readOnly={readOnly}
          placeholder=" "
        />
        <label>{label}</label>
      </div>
    );
  }
);

export default Input;