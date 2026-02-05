[**tinky-spinner**](../README.md)

---

[tinky-spinner](../globals.md) / UseSpinnerResult

# Interface: UseSpinnerResult

The result returned by the [useSpinner](../functions/useSpinner.md) hook.

## Remarks

Contains the current animation frame to display. The frame updates
automatically based on the spinner's interval timing.

## Properties

### frame

> **frame**: `string`

The current animation frame string.

#### Remarks

This value changes at regular intervals based on the selected spinner's
timing configuration. Use this value to render the animated spinner.

#### Example

```tsx
const { frame } = useSpinner();
return <Text>{frame}</Text>;
```
