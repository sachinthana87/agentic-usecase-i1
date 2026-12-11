import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import Page from "../app/page";

const fetchMock = vi.fn();

type Reply = { ok: boolean; status?: number; json: () => Promise<unknown> } | Error;

// Route each request by URL so the health and names requests can succeed or fail independently.
function respond(routes: { health: Reply; names: Reply }) {
  fetchMock.mockImplementation((url: string) => {
    const reply = url.endsWith("/api/names") ? routes.names : routes.health;
    return reply instanceof Error ? Promise.reject(reply) : Promise.resolve(reply);
  });
}

const healthy: Reply = { ok: true, json: async () => ({ status: "ok" }) };
const namesOk = (body: unknown): Reply => ({ ok: true, json: async () => body });

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("requests the names from the configured API base URL", async () => {
  respond({ health: healthy, names: namesOk(["Sachin", "Jenny"]) });
  render(<Page />);
  await screen.findByRole("table");
  expect(fetchMock).toHaveBeenCalledWith("http://localhost:8000/api/names");
});

test("shows a table with a Name column and one row per name, in order", async () => {
  respond({ health: healthy, names: namesOk(["Sachin", "Jenny"]) });
  render(<Page />);
  const table = await screen.findByRole("table");
  expect(within(table).getByRole("columnheader", { name: "Name" })).toBeDefined();
  const rows = within(table).getAllByRole("row");
  // header row + two data rows
  expect(rows).toHaveLength(3);
  expect(within(rows[1]).getByText("Sachin")).toBeDefined();
  expect(within(rows[2]).getByText("Jenny")).toBeDefined();
});

test("shows a no-names message and no data rows for an empty list", async () => {
  respond({ health: healthy, names: namesOk([]) });
  render(<Page />);
  expect(await screen.findByText(/no names/i)).toBeDefined();
  expect(screen.queryByRole("row")).toBeNull();
});

test("shows a loading message and no rows while the names request is in flight", async () => {
  fetchMock.mockImplementation((url: string) =>
    url.endsWith("/api/names") ? new Promise(() => {}) : Promise.resolve(healthy),
  );
  render(<Page />);
  expect(await screen.findByText(/loading names/i)).toBeDefined();
  expect(screen.queryByRole("row")).toBeNull();
});

test("shows a could-not-load message when the names request fails", async () => {
  respond({ health: healthy, names: new TypeError("Failed to fetch") });
  render(<Page />);
  expect(await screen.findByText(/names could not be loaded/i)).toBeDefined();
  expect(screen.queryByRole("table")).toBeNull();
});

test("shows a could-not-load message when the names request returns an error status", async () => {
  respond({ health: healthy, names: { ok: false, status: 500, json: async () => ({}) } });
  render(<Page />);
  expect(await screen.findByText(/names could not be loaded/i)).toBeDefined();
});

test.each([
  ["an object", { names: ["Sachin"] }],
  ["a string", "Sachin"],
  ["an array containing a non-string", ["Sachin", 42]],
])("shows a could-not-load message when the body is %s", async (_label, body) => {
  respond({ health: healthy, names: namesOk(body) });
  render(<Page />);
  expect(await screen.findByText(/names could not be loaded/i)).toBeDefined();
  expect(screen.queryByRole("table")).toBeNull();
});

test("names failing does not change the healthy display", async () => {
  respond({ health: healthy, names: new TypeError("Failed to fetch") });
  render(<Page />);
  expect(await screen.findByText(/names could not be loaded/i)).toBeDefined();
  expect(await screen.findByText(/backend is healthy/i)).toBeDefined();
});

test("health failing does not stop the names table from showing", async () => {
  respond({ health: new TypeError("Failed to fetch"), names: namesOk(["Sachin", "Jenny"]) });
  render(<Page />);
  expect(await screen.findByText(/backend is unreachable/i)).toBeDefined();
  const table = await screen.findByRole("table");
  expect(within(table).getByText("Sachin")).toBeDefined();
});
