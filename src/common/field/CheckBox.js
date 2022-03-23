import { Form } from "react-bootstrap";

export function CheckBox(props) {
  return (
    <Form.Group>
      <Form.Check
        type="checkbox"
        label={props.label}
        name={props.name}
        onChange={props.handleChange}
        checked={props.value ? props.value : false}
        required={props.required}
      />
      <Form.Text className="text-muted error">
        {props.error ? props.error : null}
      </Form.Text>
    </Form.Group>
  );
}

export default CheckBox;
