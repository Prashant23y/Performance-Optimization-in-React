import { useState } from "react";

export default function useToggleItems(initialValue = [], initialPosition = 0) {
  if (!Array.isArray(initialValue) || initialValue.length === 0) {
    throw new Error(
      "useToggleItems requires a non-empty array as the first argument"
    );
  }

  const [position, setPosition] = useState(
    initialPosition >= 0 && initialPosition < initialValue.length
      ? initialPosition
      : 0
  );

  const toggleState = () => {
    setPosition((prev) => (prev + 1) % initialValue.length);
  };

  return [initialValue[position], toggleState];
}
