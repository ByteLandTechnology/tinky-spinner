[**tinky-spinner**](../README.md)

---

[tinky-spinner](../globals.md) / UseSpinnerProps

# Interface: UseSpinnerProps

Props for the [useSpinner](../functions/useSpinner.md) hook.

## Remarks

Use these props to configure the spinner animation behavior.
The hook manages the animation state internally and returns the current frame.

## Properties

### type?

> `optional` **type**: [`SpinnerName`](../type-aliases/SpinnerName.md)

The type of spinner animation to use.

#### Remarks

This determines which animation frames and interval timing to use.
The hook will automatically cycle through the frames at the defined interval.

#### Default

```ts
"dots";
```

#### See

[SpinnerName](../type-aliases/SpinnerName.md) for the complete list of available spinner types

#### Example

```tsx
const { frame } = useSpinner({ type: "arrow3" });
```
