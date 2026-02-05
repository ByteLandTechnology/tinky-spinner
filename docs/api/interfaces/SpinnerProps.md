[**tinky-spinner**](../README.md)

---

[tinky-spinner](../globals.md) / SpinnerProps

# Interface: SpinnerProps

Props for the [Spinner](../functions/Spinner.md) component.

## Properties

### label?

> `readonly` `optional` **label**: `string`

The label text displayed next to the spinner.

#### Remarks

The label is optional. When provided, it appears to the right of the spinner frame
with a gap between them as defined by the theme.

#### Example

```tsx
<Spinner label="Loading data..." />
```

---

### type?

> `readonly` `optional` **type**: [`SpinnerName`](../type-aliases/SpinnerName.md)

The type of spinner animation to display.

#### Remarks

This library uses [cli-spinners](https://github.com/sindresorhus/cli-spinners)
which provides over 100 different spinner types. Each spinner has its own animation
frames and interval timing.

Popular spinner types include:

- `"dots"` - Classic dot animation (default)
- `"line"` - Simple line spinner
- `"arrow3"` - Arrow progression

#### Default

```ts
"dots";
```

#### See

[SpinnerName](../type-aliases/SpinnerName.md) for the complete list of available spinner types

#### Example

```tsx
<Spinner type="arrow3" />
```
