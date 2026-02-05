import { describe, expect, test } from "bun:test";
import { render } from "tinky-test";
import { Text } from "tinky";
import { type SpinnerName } from "cli-spinners";
import delay from "delay";
import { useSpinner } from "../src/hooks/use-spinner.js";

const TestComponent = ({ type }: { type?: SpinnerName }) => {
  const { frame } = useSpinner({ type });
  return <Text>{frame}</Text>;
};

describe("useSpinner", () => {
  test("returns initial frame", () => {
    const { lastFrame } = render(<TestComponent type="dots" />);
    // "dots" frames: ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"]
    expect(lastFrame()).toBe("⠋");
  });

  test("updates frame after interval", async () => {
    const { lastFrame } = render(<TestComponent type="dots" />);
    expect(lastFrame()).toBe("⠋");

    // dots interval is 80ms. Wait enough for at least one update.
    await delay(100);

    expect(lastFrame()).not.toBe("⠋");
  });
});
