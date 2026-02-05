[**tinky-spinner**](../README.md)

---

[tinky-spinner](../globals.md) / Spinner

# Function: Spinner()

> **Spinner**(`props`): `Element`

A CLI spinner component that displays an animated loading indicator.

## Parameters

### props

[`SpinnerProps`](../interfaces/SpinnerProps.md)

The component props

## Returns

`Element`

The rendered spinner component

## Remarks

The Spinner component provides animated loading spinners for CLI applications.
It uses the [cli-spinners](https://github.com/sindresorhus/cli-spinners)
library which offers over 100 different spinner types.

The component automatically animates through the spinner's frames at the defined
interval. It supports theming through the tinky-theme system, allowing customization
of colors, spacing, and other visual properties.

## Examples

Basic usage with default spinner:

```tsx
import { Spinner } from "tinky-spinner";

function App() {
  return <Spinner />;
}
```

With custom label and spinner type:

```tsx
import { Spinner } from "tinky-spinner";

function App() {
  return <Spinner type="arrow3" label="Processing..." />;
}
```
