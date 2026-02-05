[**tinky-spinner**](../README.md)

---

[tinky-spinner](../globals.md) / spinnerTheme

# Variable: spinnerTheme

> `const` **spinnerTheme**: `object`

The default theme configuration for the [Spinner](../functions/Spinner.md) component.

## Type Declaration

### styles

> **styles**: `object`

#### styles.container()

> **container**: () => `BoxProps`

Styles for the spinner container element.

##### Returns

`BoxProps`

The Box component props for the container

##### Remarks

The container is a Box component that holds the spinner frame and optional label.
By default, it uses a gap of 1 to create space between the frame and label.

#### styles.frame()

> **frame**: () => `TextProps`

Styles for the spinner frame element.

##### Returns

`TextProps`

The Text component props for the frame

##### Remarks

The frame displays the current animation character(s) of the spinner.
By default, it renders in blue color to indicate an active/loading state.

#### styles.label()

> **label**: () => `TextProps`

Styles for the spinner label element.

##### Returns

`TextProps`

The Text component props for the label

##### Remarks

The label displays optional text next to the spinner frame.
By default, it has no specific styles and inherits from parent components.

## Remarks

This theme object defines the default styling for the Spinner component,
including container layout, frame color, and label styles. It follows the
ComponentTheme interface from tinky-theme for seamless integration with
the theming system.

The theme can be extended or overridden using the ThemeProvider from
tinky-theme to customize the appearance of spinners across your application.

## Example

Customizing the spinner theme:

```tsx
import { ThemeProvider, extendTheme } from "tinky-theme";
import { spinnerTheme } from "tinky-spinner";

const customTheme = extendTheme(spinnerTheme, {
  styles: {
    frame: () => ({
      color: "green",
      bold: true,
    }),
  },
});

function App() {
  return (
    <ThemeProvider theme={customTheme}>
      <MyApp />
    </ThemeProvider>
  );
}
```
