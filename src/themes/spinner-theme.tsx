import { type BoxProps, type TextProps } from "tinky";
import { type ComponentTheme } from "tinky-theme";

/**
 * The default theme configuration for the {@link Spinner} component.
 *
 * @remarks
 * This theme object defines the default styling for the Spinner component,
 * including container layout, frame color, and label styles. It follows the
 * ComponentTheme interface from tinky-theme for seamless integration with
 * the theming system.
 *
 * The theme can be extended or overridden using the ThemeProvider from
 * tinky-theme to customize the appearance of spinners across your application.
 *
 * @example
 * Customizing the spinner theme:
 * ```tsx
 * import { ThemeProvider, extendTheme } from 'tinky-theme';
 * import { spinnerTheme } from 'tinky-spinner';
 *
 * const customTheme = extendTheme(spinnerTheme, {
 *   styles: {
 *     frame: () => ({
 *       color: 'green',
 *       bold: true,
 *     }),
 *   },
 * });
 *
 * function App() {
 *   return (
 *     <ThemeProvider theme={customTheme}>
 *       <MyApp />
 *     </ThemeProvider>
 *   );
 * }
 * ```
 *
 * @public
 */
export const spinnerTheme = {
  styles: {
    /**
     * Styles for the spinner container element.
     *
     * @remarks
     * The container is a Box component that holds the spinner frame and optional label.
     * By default, it uses a gap of 1 to create space between the frame and label.
     *
     * @returns The Box component props for the container
     */
    container: (): BoxProps => ({
      gap: 1,
    }),

    /**
     * Styles for the spinner frame element.
     *
     * @remarks
     * The frame displays the current animation character(s) of the spinner.
     * By default, it renders in blue color to indicate an active/loading state.
     *
     * @returns The Text component props for the frame
     */
    frame: (): TextProps => ({
      color: "blue",
    }),

    /**
     * Styles for the spinner label element.
     *
     * @remarks
     * The label displays optional text next to the spinner frame.
     * By default, it has no specific styles and inherits from parent components.
     *
     * @returns The Text component props for the label
     */
    label: (): TextProps => ({}),
  },
} satisfies ComponentTheme;

/**
 * The type definition for the spinner theme configuration.
 *
 * @remarks
 * This type is inferred from the {@link spinnerTheme} object and can be used
 * to create custom theme configurations that are compatible with the Spinner
 * component's theming system.
 *
 * @example
 * Creating a custom theme:
 * ```tsx
 * import type { SpinnerTheme } from 'tinky-spinner';
 *
 * const myTheme: SpinnerTheme = {
 *   styles: {
 *     container: () => ({ gap: 2 }),
 *     frame: () => ({ color: 'magenta', bold: true }),
 *     label: () => ({ color: 'gray' }),
 *   },
 * };
 * ```
 *
 * @public
 */
export type SpinnerTheme = typeof spinnerTheme;
