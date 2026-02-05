/**
 * @packageDocumentation
 *
 * Tinky Spinner - A React CLI spinner component library built on top of the Taffy layout engine.
 *
 * @remarks
 * This library provides animated loading spinners for CLI applications built with React.
 * It supports over 100 different spinner types from the cli-spinners library,
 * with customizable labels and theming support.
 *
 * @example
 * ```tsx
 * import { Spinner } from 'tinky-spinner';
 *
 * function App() {
 *   return <Spinner type="dots" label="Loading..." />;
 * }
 * ```
 *
 * @see {@link https://github.com/sindresorhus/cli-spinners | cli-spinners} for available spinner types
 */

export { Spinner, type SpinnerProps } from "./components/Spinner.js";
export {
  useSpinner,
  type UseSpinnerProps,
  type UseSpinnerResult,
} from "./hooks/use-spinner.js";
export { type SpinnerName } from "cli-spinners";
export { spinnerTheme, type SpinnerTheme } from "./themes/spinner-theme.js";
