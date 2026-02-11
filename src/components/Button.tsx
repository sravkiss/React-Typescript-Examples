import { useState } from "react";

type ButtonProps = {
  title: string;
  onClick: () => void;
};

export const Button = ({title, onClick}:ButtonProps) => {
  console.log(title);

  const [counter, setCounter] = useState<number>(0);

  function handleOnClick() {
    onClick();
    setCounter(counter+1);
  }

  return (
    <button onClick={handleOnClick}>
      {title} <br/>number of clicks: {counter}
    </button>
  );
}