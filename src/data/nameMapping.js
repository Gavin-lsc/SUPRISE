import { getBlessingTheme } from './blessingThemes.js';

export const NAME_BLESSINGS = {
  '\u674e\u4e91\u8e4a': '\u613f\u5c06\u957f\u5251\u62c2\u5929\u8863\uff0c\u5927\u4efb\u5c06\u964d\uff0c\u4f55\u5fc5\u8bc9\u6d41\u5e74',
  '\u90ed\u5f66\u742a': '\u7eb5\u4f7f\u9ed1\u591c\u6f2b\u957f\uff0c\u4ea6\u6709\u661f\u8fb0\u5f15\u8def',
  '\u5b8b\u656c\u656c': '\u613f\u6d88\u4e09\u969c\u8bf8\u70e6\u607c\uff0c\u613f\u5f97\u667a\u6167\u771f\u660e\u4e86',
  '\u6768\u5189': '\u5954\u8d74\u70ed\u7231\uff0c\u4e0d\u8d1f\u671f\u5f85',
  '\u5f20\u65b0\u5b87': '\u6b22\u8fce\u56de\u5bb6',
  '\u5218\u601d\u806a': '\u5c0f\u6dd8\u6c14\uff0c\u8f93\u6211\u540d\u5b57\u5e72\u561b'
};

export const DEFAULT_BLESSING = '\u4f60\u548b\u8fd9\u4e48\u6dd8\u5462\uff0c\u8fd8\u60f3\u8981\u81ea\u884c\u8f66\uff1f';

export const BLESSING_THEME = {
  '\u674e\u4e91\u8e4a': 'blade',
  '\u90ed\u5f66\u742a': 'stars',
  '\u5b8b\u656c\u656c': 'zen',
  '\u6768\u5189': 'sunrise',
  '\u5f20\u65b0\u5b87': 'home',
  '\u5218\u601d\u806a': 'mischief',
  default: 'default'
};

export function resolveBlessing(rawName) {
  const name = rawName.trim();
  const blessingTheme = getBlessingTheme(name);
  const blessing = NAME_BLESSINGS[name] ?? DEFAULT_BLESSING;
  const theme = BLESSING_THEME[name] ?? BLESSING_THEME.default;
  return { name, blessing, theme, blessingTheme, isEasterEgg: false };
}
