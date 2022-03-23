import { useState } from "react";

function useFilter(data, filterProps) {
  const [filtered, setFiltered] = useState(data);

  const onChange = useCallback((e) => {
    setFiltered();
  });

  return onChange;
}
