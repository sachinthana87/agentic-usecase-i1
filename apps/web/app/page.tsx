"use client";

import { useEffect, useState } from "react";
import { API_URL } from "./api";
import NamesTable from "./names-table";

type Status = { state: "loading" } | { state: "healthy"; status: string } | { state: "unreachable" };

export default function Home() {
  const [status, setStatus] = useState<Status>({ state: "loading" });

  useEffect(() => {
    let cancelled = false;
    const update = (next: Status) => {
      if (!cancelled) setStatus(next);
    };

    fetch(`${API_URL}/api/health`)
      .then(async (response) => {
        if (!response.ok) throw new Error(`Unexpected status ${response.status}`);
        const body = await response.json();
        if (body?.status !== "ok") throw new Error("Backend is not healthy");
        update({ state: "healthy", status: body.status });
      })
      .catch(() => update({ state: "unreachable" }));

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main style={{ fontFamily: "system-ui, sans-serif", margin: "4rem auto", maxWidth: "40rem" }}>
      <h1>Backend connection</h1>
      {status.state === "loading" && <p>Checking the backend…</p>}
      {status.state === "healthy" && (
        <p>
          Backend is healthy (status: <strong>{status.status}</strong>)
        </p>
      )}
      {status.state === "unreachable" && (
        <p>Backend is unreachable. Is the API running at {API_URL}?</p>
      )}
      <NamesTable />
    </main>
  );
}
