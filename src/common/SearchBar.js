import React, { useState, useEffect } from "react";
import { Form } from "react-bootstrap";

function SearchBar(props) {
  return (
    <Form.Control
      type="text"
      placeholder="Search Customer"
      onChange={props.handleSearch}
    />
  );
}

export function useSearchBar(data, searchProps, placeholder = "Search") {
  const [filtered, setFiltered] = useState(data);

  useEffect(() => {
    setFiltered(data);
  }, [data]);

  const onChange = (event) => {
    const value = event.target.value.toLowerCase();
    const c = data.filter((d) => {
      return searchProps(d).toLowerCase().includes(value);
    });
    setFiltered(c);
  };

  return [
    <Form.Control type="text" placeholder={placeholder} onChange={onChange} />,
    filtered,
  ];
}

export default SearchBar;
