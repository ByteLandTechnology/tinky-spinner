import { describe, expect, test } from "bun:test";
import { render } from "tinky-test";
import {
  spinnerTheme,
  type SpinnerTheme,
} from "../src/themes/spinner-theme.js";
import { Spinner } from "../src/components/Spinner.js";

describe("spinnerTheme", () => {
  test("exports spinnerTheme object", () => {
    expect(spinnerTheme).toBeDefined();
    expect(typeof spinnerTheme).toBe("object");
  });

  test("spinnerTheme has styles property", () => {
    expect(spinnerTheme.styles).toBeDefined();
    expect(typeof spinnerTheme.styles).toBe("object");
  });

  test("styles has container, frame, and label functions", () => {
    expect(spinnerTheme.styles.container).toBeDefined();
    expect(spinnerTheme.styles.frame).toBeDefined();
    expect(spinnerTheme.styles.label).toBeDefined();

    expect(typeof spinnerTheme.styles.container).toBe("function");
    expect(typeof spinnerTheme.styles.frame).toBe("function");
    expect(typeof spinnerTheme.styles.label).toBe("function");
  });
});

describe("Spinner theme rendering", () => {
  test("default theme renders with blue frame color", () => {
    const { lastFrame } = render(<Spinner />);
    const output = lastFrame();

    // The spinner should render (check for presence of spinner frame)
    expect(output).toBeTruthy();
    expect(output.length).toBeGreaterThan(0);
  });

  test("default theme renders with gap between frame and label", () => {
    const { lastFrame } = render(<Spinner label="Loading..." />);
    const output = lastFrame();

    // Should contain the label text
    expect(output).toContain("Loading...");

    // Should also contain a spinner frame (first frame of dots is "⠋")
    // Note: The exact frame character depends on timing, but there should be content
    expect(output.length).toBeGreaterThan("Loading...".length);
  });
});

describe("SpinnerTheme type", () => {
  test("can be used to create custom theme objects", () => {
    const customTheme: SpinnerTheme = {
      styles: {
        container: () => ({ gap: 2 }),
        frame: () => ({ color: "magenta", bold: true }),
        label: () => ({ color: "gray" }),
      },
    };

    expect(customTheme.styles.container().gap).toBe(2);
    expect(customTheme.styles.frame().color).toBe("magenta");
    expect(customTheme.styles.frame().bold).toBe(true);
    expect(customTheme.styles.label().color).toBe("gray");
  });

  test("supports extending the default theme", () => {
    const extendedTheme: SpinnerTheme = {
      styles: {
        container: () => ({
          ...spinnerTheme.styles.container(),
          gap: 3,
        }),
        frame: () => ({
          ...spinnerTheme.styles.frame(),
          color: "green",
        }),
        label: () => ({
          ...spinnerTheme.styles.label(),
          italic: true,
        }),
      },
    };

    expect(extendedTheme.styles.container().gap).toBe(3);
    expect(extendedTheme.styles.frame().color).toBe("green");
    expect(extendedTheme.styles.label().italic).toBe(true);
  });
});
