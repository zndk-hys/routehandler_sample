'use client'

import DatacacheSearch from "@/components/DatacacheSearch";
import ForcestaticSearch from "@/components/ForcestaticSearch";
import SimpleSearch from "@/components/SimpleSearch";
import { useState } from "react";

export default function Home() {
  const [q, setQ] = useState('');
  const [json, setJson] = useState('');

  return (
    <div>
      <main>
        <input type="text" value={q} onChange={e => setQ(e.currentTarget.value)} />
        <SimpleSearch q={q} setJson={setJson} />
        <DatacacheSearch q={q} setJson={setJson} />
        {/* <ForcestaticSearch q={q} setJson={setJson} /> */}
        <textarea value={json} readOnly />
      </main>
    </div>
  );
}
