import { describe, expect, test } from "bun:test";
import {
  spinnerTheme,
  type SpinnerTheme,
} from "../src/themes/spinner-theme.js";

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

  test("container() returns BoxProps with default gap", () => {
    const containerProps = spinnerTheme.styles.container();
    expect(containerProps).toBeDefined();
    expect(containerProps.gap).toBe(1);
  });

  test("frame() returns TextProps with default color", () => {
    const frameProps = spinnerTheme.styles.frame();
    expect(frameProps).toBeDefined();
    expect(frameProps.color).toBe("blue");
  });

  test("label() returns TextProps", () => {
    const labelProps = spinnerTheme.styles.label();
    expect(labelProps).toBeDefined();
    expect(typeof labelProps).toBe("object");
  });

  test("spinnerTheme satisfies ComponentTheme type", () => {
    // The theme object should have the correct structure
    // This is a type-level check that we're verifying at runtime
    const theme: SpinnerTheme = spinnerTheme;
    expect(theme).toBeDefined();
    expect(theme.styles).toBeDefined();
    expect(typeof theme.styles.container).toBe("function");
    expect(typeof theme.styles.frame).toBe("function");
    expect(typeof theme.styles.label).toBe("function");
  });

  test("theme functions return immutable objects", () => {
    const container1 = spinnerTheme.styles.container();
    const container2 = spinnerTheme.styles.container();

    // Each call should return a new object
    expect(container1).not.toBe(container2);
    expect(container1).toEqual(container2);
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
    expect(extendedTheme.styles.frame().bold).toBeUndefined();
    expect(extendedTheme.styles.label().italic).toBe(true);
  });
});
