import { useEffect, useState } from "react";
import spinners, { type SpinnerName } from "cli-spinners";

/**
 * Props for the {@link useSpinner} hook.
 *
 * @remarks
 * Use these props to configure the spinner animation behavior.
 * The hook manages the animation state internally and returns the current frame.
 *
 * @public
 */
export interface UseSpinnerProps {
  /**
   * The type of spinner animation to use.
   *
   * @remarks
   * This determines which animation frames and interval timing to use.
   * The hook will automatically cycle through the frames at the defined interval.
   *
   * @default "dots"
   *
   * @see {@link SpinnerName} for the complete list of available spinner types
   *
   * @example
   * ```tsx
   * const { frame } = useSpinner({ type: "arrow3" });
   * ```
   */
  type?: SpinnerName;
}

/**
 * The result returned by the {@link useSpinner} hook.
 *
 * @remarks
 * Contains the current animation frame to display. The frame updates
 * automatically based on the spinner's interval timing.
 *
 * @public
 */
export interface UseSpinnerResult {
  /**
   * The current animation frame string.
   *
   * @remarks
   * This value changes at regular intervals based on the selected spinner's
   * timing configuration. Use this value to render the animated spinner.
   *
   * @example
   * ```tsx
   * const { frame } = useSpinner();
   * return <Text>{frame}</Text>;
   * ```
   */
  frame: string;
}

/**
 * A React hook that manages spinner animation state.
 *
 * @remarks
 * This hook provides the core animation logic for CLI spinners. It manages
 * the animation frame state and automatically cycles through frames at the
 * appropriate interval for the selected spinner type.
 *
 * The hook handles cleanup automatically when the component unmounts,
 * preventing memory leaks from lingering intervals.
 *
 * @param props - Configuration options for the spinner animation
 * @param props.type - The spinner type to use (defaults to "dots")
 * @returns An object containing the current animation frame
 *
 * @example
 * Basic usage:
 * ```tsx
 * import { useSpinner } from 'tinky-spinner';
 * import { Text } from 'tinky';
 *
 * function LoadingIndicator() {
 *   const { frame } = useSpinner();
 *   return <Text>{frame} Loading...</Text>;
 * }
 * ```
 *
 * @example
 * With custom spinner type:
 * ```tsx
 * import { useSpinner } from 'tinky-spinner';
 * import { Text } from 'tinky';
 *
 * function ProcessingIndicator() {
 *   const { frame } = useSpinner({ type: 'arrow3' });
 *   return <Text>{frame} Processing...</Text>;
 * }
 * ```
 *
 * @public
 */
export function useSpinner({
  type = "dots",
}: UseSpinnerProps): UseSpinnerResult {
  const [frame, setFrame] = useState(0);
  const spinner = spinners[type];

  useEffect(() => {
    const timer = setInterval(() => {
      setFrame((previousFrame) => {
        const isLastFrame = previousFrame === spinner.frames.length - 1;
        return isLastFrame ? 0 : previousFrame + 1;
      });
    }, spinner.interval);

    return () => {
      clearInterval(timer);
    };
  }, [spinner]);

  return {
    frame: spinner.frames[frame] ?? "",
  };
}
