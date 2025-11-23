'use client'

import DatacacheSearch from "@/components/DatacacheSearch";
import ForcestaticSearch from "@/components/ForcestaticSearch";
import SimpleSearch from "@/components/SimpleSearch";
import TanstackDatacacheSearch from "@/components/TanstackDatacacheSearch";
import TanstackSimpleSearch from "@/components/TanstackSimpleSearch";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

const queryClient = new QueryClient();

export default function Home() {
  const [q, setQ] = useState('');
  const [json, setJson] = useState('');

  return (
    <QueryClientProvider client={queryClient}>
      <div>
        <main>
          <input type="text" value={q} onChange={e => setQ(e.currentTarget.value)} />
          <SimpleSearch q={q} setJson={setJson} />
          <DatacacheSearch q={q} setJson={setJson} />
          {/* <ForcestaticSearch q={q} setJson={setJson} /> */}
          <TanstackSimpleSearch q={q} setJson={setJson} />
          <TanstackDatacacheSearch q={q} setJson={setJson} />
          <textarea value={json} readOnly />
        </main>
      </div>
    </QueryClientProvider>
  );
}
