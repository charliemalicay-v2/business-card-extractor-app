import { describe, expect, it, vi } from "vitest";
import { fireEvent, screen } from "@testing-library/react";
import { UploadDropzone } from "@/components/upload/UploadDropzone";
import { renderWithQueryClient } from "@/test/render";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

describe("UploadDropzone", () => {
  it("offers only JPEG and PNG in the file picker", () => {
    const { container } = renderWithQueryClient(<UploadDropzone />);
    expect(container.querySelector('input[type="file"]')).toHaveAttribute(
      "accept",
      "image/jpeg,image/png"
    );
  });

  // Dropped files bypass the picker's `accept` filter.
  it.each(["image/webp", "image/heic", "image/gif"])(
    "rejects a dropped %s file before uploading",
    async (type) => {
      renderWithQueryClient(<UploadDropzone />);
      fireEvent.drop(screen.getByRole("button"), {
        dataTransfer: { files: [new File(["x"], "card", { type })] },
      });
      expect(
        await screen.findByText("Please select a JPEG or PNG image.")
      ).toBeInTheDocument();
    }
  );
});
