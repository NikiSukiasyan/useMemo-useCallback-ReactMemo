import React, { useRef } from "react";

function Child(props) {
  const renderCounter = useRef(0);

  console.log("Child Rendered", ++renderCounter.current, "ხელ");

  return (
    <div className="box">
      Child
      {props.count}
    </div>
  );
}

export default React.memo(Child, (prevState, nextState) => {
  if (prevState === nextState) {
    return true;
  } else {
    return false;
  }
});
