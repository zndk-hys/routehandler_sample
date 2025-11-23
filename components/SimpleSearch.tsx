import { Dispatch, SetStateAction } from "react";

type Props = {
  q: string;
  setJson: Dispatch<SetStateAction<string>>;
}

export default function SimpleSearch({q, setJson}: Props) {
  const onClick = async () => {
    const response = await fetch(`/api/simple-search?q=${q}`);
    const json = await response.json();
    setJson(JSON.stringify(json));
  }

  return (
    <button onClick={onClick}>SimpleSearch</button>
  )
}