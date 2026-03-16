import "./App.css";
import { useMemo, useRef, useState } from "react";

export const initialItems = new Array(29_999_999).fill(0).map((_, i) => {
  return {
    id: i,
    isSelected: i === 29_999_998,
  };
});

function App() {
  const renderCounter = useRef(0);
  const [count, setCount] = useState(0);
  const [items, setItems] = useState(initialItems);

  console.log("App Rendered", ++renderCounter.current, "ხელ");

  const filteredItems = useMemo(() => {
    return items.find((item) => {
      return item.isSelected;
    });
  }, [items]);

  return (
    <>
      <p>The Last Item's id is : {filteredItems.id}</p>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Increase Count
      </button>
      <h1>{count}</h1>
    </>
  );
}

export default App;
