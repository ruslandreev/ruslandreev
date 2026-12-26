# Colors & Design Tokens

The RAOLI palette is intentionally small: two tokens define the surface and the signal.

## Tokens

| Token | HEX | Role |
| --- | --- | --- |
| `RAOLI Black` | `#101010` | Primary surface, dark backgrounds, and text on gold |
| `RAOLI Gold` | `#F7E596` | Primary accent, text on black, borders, and interaction states |

Source of truth: `tokens/colors.txt`.

## Usage

- Use `#101010` as the base background.
- Use `#F7E596` for primary text, outlines, and active states.
- Use `rgba(247, 229, 150, 0.15)` for hairline borders and `rgba(247, 229, 150, 0.30)` for stronger dividers.
- Do not introduce additional brand colors into the interface palette.

## Contrast

`#F7E596` on `#101010` is approximately 15:1, above WCAG AAA for normal text. The inverse pairing, `#101010` on `#F7E596`, is equally valid. For small text, prefer `#F7E596` on `#101010`.

## License

The palette and token files are governed by [`LICENSE`](LICENSE). Commercial use requires prior written consent from RAOLI.