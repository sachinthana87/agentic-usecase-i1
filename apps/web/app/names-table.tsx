"use client";

import { useEffect, useState } from "react";
import { API_URL } from "./api";

type Names = { state: "loading" } | { state: "loaded"; names: string[] } | { state: "error" };

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

export default function NamesTable() {
  const [names, setNames] = useState<Names>({ state: "loading" });

  useEffect(() => {
    let cancelled = false;
    const update = (next: Names) => {
      if (!cancelled) setNames(next);
    };

    fetch(`${API_URL}/api/names`)
      .then(async (response) => {
        if (!response.ok) throw new Error(`Unexpected status ${response.status}`);
        const body: unknown = await response.json();
        if (!isStringArray(body)) throw new Error("Names response is not a list of strings");
        update({ state: "loaded", names: body });
      })
      .catch(() => update({ state: "error" }));

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section>
      <h2>Names</h2>
      {names.state === "loading" && <p>Loading names…</p>}
      {names.state === "error" && <p>The names could not be loaded.</p>}
      {names.state === "loaded" && names.names.length === 0 && <p>There are no names.</p>}
      {names.state === "loaded" && names.names.length > 0 && (
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", borderBottom: "1px solid #888", padding: "0.5rem" }}>Name</th>
            </tr>
          </thead>
          <tbody>
            {names.names.map((name, index) => (
              <tr key={`${index}-${name}`}>
                <td style={{ borderBottom: "1px solid #ddd", padding: "0.5rem" }}>{name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
