import { useEffect, useState } from "react";
import spinners, { type SpinnerName } from "cli-spinners";
import { Box, Text } from "tinky";
import { useComponentTheme } from "tinky-theme";
import { spinnerTheme } from "../themes/spinner-theme.js";

/**
 * Props for the {@link Spinner} component.
 *
 * @public
 */
export interface SpinnerProps {
  /**
   * The label text displayed next to the spinner.
   *
   * @remarks
   * The label is optional. When provided, it appears to the right of the spinner frame
   * with a gap between them as defined by the theme.
   *
   * @example
   * ```tsx
   * <Spinner label="Loading data..." />
   * ```
   */
  readonly label?: string;

  /**
   * The type of spinner animation to display.
   *
   * @remarks
   * This library uses {@link https://github.com/sindresorhus/cli-spinners | cli-spinners}
   * which provides over 100 different spinner types. Each spinner has its own animation
   * frames and interval timing.
   *
   * Popular spinner types include:
   * - `"dots"` - Classic dot animation (default)
   * - `"line"` - Simple line spinner
   * - `"arrow3"` - Arrow progression
   *
   * @default "dots"
   *
   * @see {@link SpinnerName} for the complete list of available spinner types
   *
   * @example
   * ```tsx
   * <Spinner type="arrow3" />
   * ```
   */
  readonly type?: SpinnerName;
}

/**
 * A CLI spinner component that displays an animated loading indicator.
 *
 * @remarks
 * The Spinner component provides animated loading spinners for CLI applications.
 * It uses the {@link https://github.com/sindresorhus/cli-spinners | cli-spinners}
 * library which offers over 100 different spinner types.
 *
 * The component automatically animates through the spinner's frames at the defined
 * interval. It supports theming through the tinky-theme system, allowing customization
 * of colors, spacing, and other visual properties.
 *
 * @param props - The component props
 * @returns The rendered spinner component
 *
 * @example
 * Basic usage with default spinner:
 * ```tsx
 * import { Spinner } from 'tinky-spinner';
 *
 * function App() {
 *   return <Spinner />;
 * }
 * ```
 *
 * @example
 * With custom label and spinner type:
 * ```tsx
 * import { Spinner } from 'tinky-spinner';
 *
 * function App() {
 *   return (
 *     <Spinner
 *       type="arrow3"
 *       label="Processing..."
 *     />
 *   );
 * }
 * ```
 *
 * @public
 */
export function Spinner({ label, type = "dots" }: SpinnerProps) {
  const { styles } = useComponentTheme("Spinner", spinnerTheme, {
    label,
    type,
  });
  const [frameIndex, setFrameIndex] = useState(0);
  const spinner = spinners[type];

  useEffect(() => {
    const intervalId = setInterval(() => {
      setFrameIndex((previousIndex) => {
        const isLastFrame = previousIndex === spinner.frames.length - 1;
        return isLastFrame ? 0 : previousIndex + 1;
      });
    }, spinner.interval);

    return () => clearInterval(intervalId);
  }, [type, spinner.frames.length, spinner.interval]);

  const frame = spinner.frames[frameIndex] ?? "";

  return (
    <Box {...styles.container}>
      <Text {...styles.frame}>{frame}</Text>
      {label && <Text {...styles.label}>{label}</Text>}
    </Box>
  );
}
