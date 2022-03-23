import { useCallback, useState } from "react";
import { Form } from "react-bootstrap";
import { DateField, CheckBox, ChoiceField } from ".";

import "./field.css";

export function useFormData(initialData) {
  const [formData, setFormData] = useState(initialData);

  const onChange = useCallback((e) => {
    const target = e.target;
    const value = target.type === "checkbox" ? target.checked : target.value;
    const name = target.name;
    setFormData((formData) => {
      return {
        ...formData,
        [name]: value,
      };
    });
  }, []);

  return [formData, setFormData, onChange];
}

export default function Fields(props) {
  const field = props.field;
  const name = props.name;

  if (field.read_only) {
    return null;
  }

  if (field.type === "choice") {
    return <ChoiceField name={name} {...field} {...props} />;
  } else if (field.type === "date") {
    return <DateField name={name} {...field} {...props} />;
  } else if (field.type === "boolean") {
    return <CheckBox name={name} {...field} {...props} />;
  }

  return (
    <Form.Group>
      <Form.Label>
        {field.label} {field.required ? "*" : ""}
      </Form.Label>

      <Form.Text className="text-muted error">{props.error}</Form.Text>

      <Form.Control
        type={field.type === "decimal" ? "number" : field.type}
        onChange={props.handleChange}
        name={name}
        value={props.value ? props.value : ""}
        maxLength={field.max_length}
        required={field.required}
      />
    </Form.Group>
  );
}

export { DateField } from "./DateField";
export { CheckBox } from "./CheckBox";
export { ChoiceField } from "./ChoiceField";
