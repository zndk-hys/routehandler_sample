import { Dispatch, SetStateAction } from "react";

type Props = {
  q: string;
  setJson: Dispatch<SetStateAction<string>>;
}

export default function ForcestaticSearch({q, setJson}: Props) {
  const onClick = async () => {
    const response = await fetch(`/api/forcestatic-search?q=${q}`);
    const json = await response.json();
    setJson(JSON.stringify(json));
  }

  return (
    <button onClick={onClick}>ForcestaticSearch</button>
  )
}