import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Modal } from "@/components/core/Modal";

afterEach(() => {
  cleanup();
});

function ModalFocusHarness({
  onClose,
  open,
}: {
  onClose: () => void;
  open: boolean;
}) {
  return (
    <>
      <button type="button">Outside</button>
      <Modal onClose={onClose} open={open} title="Confirm">
        <button type="button">Inside</button>
      </Modal>
    </>
  );
}

describe("Modal", () => {
  it("restores focus to the previously focused element when closed", () => {
    const onClose = vi.fn();

    const { rerender } = render(
      <ModalFocusHarness onClose={onClose} open={false} />,
    );
    const outside = screen.getByRole("button", { name: "Outside" });
    outside.focus();
    expect(document.activeElement).toBe(outside);

    rerender(<ModalFocusHarness onClose={onClose} open />);
    expect(screen.getByRole("dialog", { name: "Confirm" })).toBeVisible();

    rerender(<ModalFocusHarness onClose={onClose} open={false} />);
    expect(document.activeElement).toBe(outside);
  });
});
