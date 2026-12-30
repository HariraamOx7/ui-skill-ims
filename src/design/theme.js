// User-picked colors. A color left at its default sets nothing, so the
// fallbacks in design.css and ui-theme.css apply unchanged.
export const DEFAULT_THEME = { primary: '#1d2560', secondary: '#c59b45' };

const WHITE = '#ffffff';
const BLACK = '#000000';
const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

// Moves `color` toward `target`; amount is 0 to 1.
const mix = (color, target, amount) => {
  const to = channels(target);
  return `#${channels(color).map((c, i) => Math.round(c + (to[i] - c) * amount).toString(16).padStart(2, '0')).join('')}`;
};

const luminance = (hex) => {
  const [r, g, b] = channels(hex).map((c) => (c / 255 <= 0.04045 ? c / 255 / 12.92 : (((c / 255) + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const contrast = (a, b) => {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
};

// The color nearest to `color`, on the way to `target`, that reads against `against`.
const readable = (color, against, ratio, target) => {
  for (let step = 0; step < 20; step += 1) {
    const next = mix(color, target, step / 20);
    if (contrast(next, against) >= ratio) return next;
  }
  return target;
};

const primaryVars = (primary) => {
  const on = contrast(primary, WHITE) >= 4.5 ? WHITE : BLACK;
  const tint = mix(primary, WHITE, 0.89);
  const text = readable(primary, tint, 4.5, BLACK);
  return {
    '--theme-brand': primary,
    '--theme-on-brand': on,
    '--theme-brand-hover': mix(primary, on === WHITE ? BLACK : WHITE, 0.25),
    '--theme-brand-tint': tint,
    '--theme-brand-tint-hover': mix(primary, WHITE, 0.78),
    '--theme-brand-text': text,
    // Dialogs from ui-theme.css put white on their primary, so they take the readable shade.
    '--ui-primary': text,
    '--ui-primary-hover': mix(text, BLACK, 0.25),
    '--ui-primary-soft': tint,
    '--ui-ring': text,
  };
};

// Every property a theme may set, so that switching or resetting leaves none behind.
const PROPERTIES = [...Object.keys(primaryVars(BLACK)), '--theme-gold', '--theme-gold-on-brand'];

export function themeVars({ primary, secondary } = DEFAULT_THEME) {
  const main = primary.toLowerCase();
  const accent = secondary.toLowerCase();
  const vars = main === DEFAULT_THEME.primary ? {} : primaryVars(main);
  if (accent !== DEFAULT_THEME.secondary) {
    // The selection marker has to stand out on white and on the menu.
    vars['--theme-gold'] = readable(accent, WHITE, 3, BLACK);
  }
  if (accent !== DEFAULT_THEME.secondary || main !== DEFAULT_THEME.primary) {
    const menu = vars['--theme-brand-hover'] || '#161c48';
    const away = contrast(WHITE, menu) >= contrast(BLACK, menu) ? WHITE : BLACK;
    vars['--theme-gold-on-brand'] = readable(accent, menu, 3, away);
  }
  return vars;
}

// null restores the default.
export function applyTheme(theme) {
  const { style } = document.documentElement;
  const vars = themeVars(theme || DEFAULT_THEME);
  PROPERTIES.forEach((name) => (vars[name] ? style.setProperty(name, vars[name]) : style.removeProperty(name)));
}
