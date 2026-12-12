import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Route } from "@/routes/index";

function renderInvitation(reduced: boolean) {
  vi.stubGlobal("matchMedia", () => ({ matches: reduced, addEventListener: vi.fn(), removeEventListener: vi.fn() }));
  vi.stubGlobal("scrollTo", vi.fn());
  const Component = Route.options.component;
  if (!Component) throw new Error("Missing invitation component");
  render(<Component />);
}

afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("Invitation opening", () => {
  it("keeps the full opening playing before showing the invitation", () => {
    vi.useFakeTimers();
    renderInvitation(false);
    fireEvent.click(screen.getByRole("button", { name: "Open your invitation" }));
    act(() => { vi.advanceTimersByTime(1000); });
    expect(screen.getByRole("button", { name: "Open your invitation" })).toBeDisabled();
    act(() => { vi.advanceTimersByTime(2400); });
    expect(screen.getByRole("heading", { level: 1 })).toBeVisible();
  });

  it("allows explicit full playback with reduced motion and can replay", () => {
    vi.useFakeTimers();
    renderInvitation(true);
    fireEvent.click(screen.getByRole("button", { name: "Play opening animation" }));
    act(() => { vi.advanceTimersByTime(1000); });
    expect(screen.getByRole("button", { name: "Play opening animation" })).toBeDisabled();
    act(() => { vi.advanceTimersByTime(2400); });
    expect(screen.getByRole("heading", { level: 1 })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Replay invitation animation" }));
    expect(screen.getByRole("button", { name: "Play opening animation" })).toBeEnabled();
  });

  it("preserves the immediate opening option with reduced motion", () => {
    vi.useFakeTimers();
    renderInvitation(true);
    fireEvent.click(screen.getByRole("button", { name: "Open your invitation" }));
    act(() => { vi.advanceTimersByTime(0); });
    expect(screen.getByRole("heading", { level: 1 })).toBeVisible();
  });
});