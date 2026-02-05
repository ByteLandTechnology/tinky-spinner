[**tinky-spinner**](README.md)

---

# tinky-spinner

Tinky Spinner - A React CLI spinner component library built on top of the Taffy layout engine.

## Remarks

This library provides animated loading spinners for CLI applications built with React.
It supports over 100 different spinner types from the cli-spinners library,
with customizable labels and theming support.

## Example

```tsx
import { Spinner } from "tinky-spinner";

function App() {
  return <Spinner type="dots" label="Loading..." />;
}
```

## See

[cli-spinners](https://github.com/sindresorhus/cli-spinners) for available spinner types

## Interfaces

- [SpinnerProps](interfaces/SpinnerProps.md)
- [UseSpinnerProps](interfaces/UseSpinnerProps.md)
- [UseSpinnerResult](interfaces/UseSpinnerResult.md)

## Type Aliases

- [SpinnerName](type-aliases/SpinnerName.md)
- [SpinnerTheme](type-aliases/SpinnerTheme.md)

## Variables

- [spinnerTheme](variables/spinnerTheme.md)

## Functions

- [Spinner](functions/Spinner.md)
- [useSpinner](functions/useSpinner.md)
