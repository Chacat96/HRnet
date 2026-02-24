import "../styles/css/DateInput.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Input from "./Input";

const DateInput = ({ label, name, value, onChange }) => {
  return (
    <DatePicker
      selected={value ? new Date(value) : null}
      onChange={(date) =>
        onChange({
          target: {
            name,
            value: date ? date.toISOString().split("T")[0] : ""
          }
        })
      }
      dateFormat="dd/MM/yyyy"
      customInput={
        <Input
          label={label}
          name={name}
          readOnly
        />
      }
    />
  );
};

export default DateInput;