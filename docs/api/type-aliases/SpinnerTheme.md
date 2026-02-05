[**tinky-spinner**](../README.md)

---

[tinky-spinner](../globals.md) / SpinnerTheme

# Type Alias: SpinnerTheme

> **SpinnerTheme** = _typeof_ [`spinnerTheme`](../variables/spinnerTheme.md)

The type definition for the spinner theme configuration.

## Remarks

This type is inferred from the [spinnerTheme](../variables/spinnerTheme.md) object and can be used
to create custom theme configurations that are compatible with the Spinner
component's theming system.

## Example

Creating a custom theme:

```tsx
import type { SpinnerTheme } from "tinky-spinner";

const myTheme: SpinnerTheme = {
  styles: {
    container: () => ({ gap: 2 }),
    frame: () => ({ color: "magenta", bold: true }),
    label: () => ({ color: "gray" }),
  },
};
```
