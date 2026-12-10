import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import Page from "../app/page";

const fetchMock = vi.fn();

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("shows the backend as healthy when it reports status ok", async () => {
  fetchMock.mockResolvedValue({ ok: true, json: async () => ({ status: "ok" }) });
  render(<Page />);
  expect(await screen.findByText(/backend is healthy/i)).toBeDefined();
  expect(screen.getByText("ok")).toBeDefined();
  expect(fetchMock).toHaveBeenCalledWith("http://localhost:8000/api/health");
});

test("shows an unreachable message when the request fails", async () => {
  fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
  render(<Page />);
  expect(await screen.findByText(/backend is unreachable/i)).toBeDefined();
});

test("shows an unreachable message when the backend returns an error status", async () => {
  fetchMock.mockResolvedValue({ ok: false, status: 500, json: async () => ({}) });
  render(<Page />);
  expect(await screen.findByText(/backend is unreachable/i)).toBeDefined();
});

test("shows an unreachable message when the body is not a healthy status", async () => {
  fetchMock.mockResolvedValue({ ok: true, json: async () => ({ status: "degraded" }) });
  render(<Page />);
  expect(await screen.findByText(/backend is unreachable/i)).toBeDefined();
});
