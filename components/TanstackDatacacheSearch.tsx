import { useQueryClient } from "@tanstack/react-query";
import { Dispatch, SetStateAction } from "react";

type Props = {
  q: string;
  setJson: Dispatch<SetStateAction<string>>;
}

export default function TanstackDatacacheSearch({q, setJson}: Props) {
  const queryClient = useQueryClient();

  const onClick = async () => {
    const data = await queryClient.fetchQuery({
      queryKey: ['datacachesearch', q],
      queryFn: async () => {
        const response = await fetch(`/api/datacache-search?q=${q}`);
        const json = await response.json();
        return json;
      },
      staleTime: 36000,
    });

    setJson(JSON.stringify(data));
  }

  return (
    <button onClick={onClick}>TanstackDatacacheSearch</button>
  )
}