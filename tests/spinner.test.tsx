import { describe, expect, test } from "bun:test";
import { render } from "tinky-test";
import delay from "delay";
import { Spinner } from "../src/components/Spinner.js";

describe("Spinner", () => {
  test("renders default dots spinner", () => {
    const { lastFrame } = render(<Spinner />);
    // "dots" first frame is "⠋"
    expect(lastFrame()).toContain("⠋");
  });

  test("renders with label", () => {
    const { lastFrame } = render(<Spinner label="Loading..." />);
    const output = lastFrame();
    expect(output).toContain("⠋");
    expect(output).toContain("Loading...");
  });

  test("animation updates frames", async () => {
    const { lastFrame } = render(<Spinner type="dots" />);
    expect(lastFrame()).toContain("⠋");

    // Wait for animation update (dots interval is 80ms)
    await delay(100);

    // Should be different frame now
    expect(lastFrame()).not.toContain("⠋");
  });

  test("renders different spinner type", () => {
    // "arrow3" frames: ["▹▹▹", "▸▹▹", "▹▸▹", "▹▹▸"]
    const { lastFrame } = render(<Spinner type="arrow3" />);
    expect(lastFrame()).toContain("▹▹▹");
  });
});
