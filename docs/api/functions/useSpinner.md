[**tinky-spinner**](../README.md)

---

[tinky-spinner](../globals.md) / useSpinner

# Function: useSpinner()

> **useSpinner**(`props`): [`UseSpinnerResult`](../interfaces/UseSpinnerResult.md)

A React hook that manages spinner animation state.

## Parameters

### props

[`UseSpinnerProps`](../interfaces/UseSpinnerProps.md)

Configuration options for the spinner animation

## Returns

[`UseSpinnerResult`](../interfaces/UseSpinnerResult.md)

An object containing the current animation frame

## Remarks

This hook provides the core animation logic for CLI spinners. It manages
the animation frame state and automatically cycles through frames at the
appropriate interval for the selected spinner type.

The hook handles cleanup automatically when the component unmounts,
preventing memory leaks from lingering intervals.

## Examples

Basic usage:

```tsx
import { useSpinner } from "tinky-spinner";
import { Text } from "tinky";

function LoadingIndicator() {
  const { frame } = useSpinner();
  return <Text>{frame} Loading...</Text>;
}
```

With custom spinner type:

```tsx
import { useSpinner } from "tinky-spinner";
import { Text } from "tinky";

function ProcessingIndicator() {
  const { frame } = useSpinner({ type: "arrow3" });
  return <Text>{frame} Processing...</Text>;
}
```
