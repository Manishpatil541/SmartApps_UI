import React, { useState, useEffect } from "react";
import { Form } from "react-bootstrap";

export default function DropDown(props) {
  return (
    <Form.Control as="select" onChange={props.handleFilter}>
      <option>select</option>
    </Form.Control>
  );
}

export function useDropDownFilter(
  data,
  filterProps,
  firstOption = "Select",
  options
) {
  const [filtered, setFiltered] = useState(data);

  useEffect(() => {
    setFiltered(data);
  }, [data]);

  const onChange = (event) => {
    const value = event.target.value.toLowerCase();
    const f = data.filter((f) => {
      return filterProps(f).toLowerCase().includes(value);
    });
    setFiltered(f);
  };

  return [
    <Form.Control as="select" onChange={onChange}>
      <option value="">{firstOption}</option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.display_name}
        </option>
      ))}
    </Form.Control>,
    filtered,
  ];
}
