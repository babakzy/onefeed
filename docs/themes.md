# Themes

OneFeed has light and dark themes. On a first visit the theme follows your system setting. The theme switch in the site header and demo sidebar saves your choice in `localStorage` under `onefeed-theme`.

The theme tokens live at the top of [`site/src/styles.css`](../site/src/styles.css). The default `:root` block is the light theme. The `:root[data-theme="dark"]` block is the dark theme. Both set the same variables, so a theme can swap them without changing any components.

## Add a custom theme

Add one block to `site/src/styles.css` that sets the variables. For example:

```css
:root[data-theme="ocean"] {
  color-scheme: light;
  --paper: #f2f7fb;
  --surface: #ffffff;
  --ink: #0b1c2a;
  --ink-soft: #1c3b52;
  --mute: #476273;
  --faint: #5b7482;
  --line: #d8e5ed;
  --wash: #e9f2f8;
  --leaf: #0f6b8a;
  --leaf-hover: #0b5872;
  --leaf-soft: #d7ebf4;
  --on-leaf: #ffffff;
  --strong: #0b2433;
  --strong-hover: #071a25;
  --on-strong: #ffffff;
  --on-ink: #ffffff;
  --warm: #f5ecd2;
  --highlight: #f3e38a;
  --dash: #9bb3c2;
  --mark-bg: #ffffff;
}
```

Then set `data-theme="ocean"` on the `<html>` element. To keep a custom theme after reload, add its name to the theme handling in [`site/src/lib/theme.tsx`](../site/src/lib/theme.tsx).

The optional `--card-shadow` and `--ring-shadow` variables control shadows and can be left at their defaults.

## Tokens

| Token | Used for |
| --- | --- |
| `paper` | Page background |
| `surface` | Cards, panels, and the demo column |
| `ink` | Primary text |
| `ink-soft` | Secondary dark text and initial badges |
| `mute` | Secondary text and sentences |
| `faint` | Small meta text |
| `line` | Borders and dividers |
| `wash` | Subtle fills and hover backgrounds |
| `leaf` | Links, accents, and primary buttons |
| `leaf-hover` | Primary button hover |
| `leaf-soft` | Tinted accent backgrounds and chips |
| `on-leaf` | Text on `leaf` backgrounds |
| `strong` | Dark cards, buttons, and code blocks |
| `strong-hover` | Dark button hover |
| `on-strong` | Text on `strong` backgrounds |
| `on-ink` | Text on `ink` backgrounds |
| `warm` | Soft highlight pills |
| `highlight` | Active step highlight |
| `mark-bg` | Background behind company logos |
| `dash` | Dashed decorative lines |

Keep text tokens readable against the surfaces they sit on. `mute`, `faint`, and `leaf` should stay at least 4.5:1 on `paper` and `surface`.
