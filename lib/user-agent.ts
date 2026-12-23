export type DeviceType = "Desktop" | "Mobile" | "Tablet" | "Bot" | "Unknown";

export interface DeviceInfo {
  browser: string;
  os: string;
  type: DeviceType;
}

type UserAgentRule<T> = {
  value: T;
  test: (userAgent: string) => boolean;
};

const patternRule = <T>(value: T, pattern: RegExp): UserAgentRule<T> => ({
  value,
  test: (userAgent) => pattern.test(userAgent),
});

const matchFirstRule = <T>(
  userAgent: string,
  rules: readonly UserAgentRule<T>[],
  fallback: T,
): T => rules.find((rule) => rule.test(userAgent))?.value ?? fallback;

const BOT_PATTERN =
  /bot|crawler|spider|crawling|slurp|bingpreview|facebookexternalhit/i;
const TABLET_PATTERN = /ipad|tablet|playbook|silk/i;
const MOBILE_PATTERN = /mobi|iphone|ipod|windows phone/i;
const ANDROID_PATTERN = /android/i;
const DESKTOP_PATTERN = /windows nt|macintosh|mac os x|x11|linux|cros/i;

const DEVICE_TYPE_RULES: readonly UserAgentRule<DeviceType>[] = [
  patternRule("Bot", BOT_PATTERN),
  {
    value: "Tablet",
    test: (userAgent) =>
      TABLET_PATTERN.test(userAgent) ||
      (ANDROID_PATTERN.test(userAgent) && !MOBILE_PATTERN.test(userAgent)),
  },
  patternRule("Mobile", MOBILE_PATTERN),
  patternRule("Desktop", DESKTOP_PATTERN),
];

const IOS_PATTERN = /iphone|ipad|ipod/i;
const WINDOWS_PHONE_PATTERN = /windows phone/i;
const WINDOWS_PATTERN = /windows nt/i;
const MACOS_PATTERN = /macintosh|mac os x/i;
const CHROMEOS_PATTERN = /cros/i;
const LINUX_PATTERN = /linux|x11/i;

const OS_RULES: readonly UserAgentRule<string>[] = [
  patternRule("iOS", IOS_PATTERN),
  patternRule("Android", ANDROID_PATTERN),
  patternRule("Windows Phone", WINDOWS_PHONE_PATTERN),
  patternRule("Windows", WINDOWS_PATTERN),
  patternRule("macOS", MACOS_PATTERN),
  patternRule("ChromeOS", CHROMEOS_PATTERN),
  patternRule("Linux", LINUX_PATTERN),
];

const BROWSER_RULES: readonly UserAgentRule<string>[] = [
  patternRule("Edge", /edg(e|a|ios)?\//i),
  patternRule("Opera", /opr\/|opera/i),
  patternRule("Firefox", /firefox\/|fxios/i),
  patternRule("Chrome", /chrome\/|crios/i),
  patternRule("Safari", /safari\//i),
  patternRule("curl", /curl\//i),
];

export const parseUserAgent = (
  userAgent: string | null | undefined,
): DeviceInfo => {
  if (!userAgent?.trim()) {
    return { browser: "Unknown", os: "Unknown", type: "Unknown" };
  }

  return {
    browser: matchFirstRule(userAgent, BROWSER_RULES, "Unknown"),
    os: matchFirstRule(userAgent, OS_RULES, "Unknown"),
    type: matchFirstRule(userAgent, DEVICE_TYPE_RULES, "Unknown"),
  };
};

export const describeDevice = (userAgent: string | null | undefined) => {
  const { browser, os, type } = parseUserAgent(userAgent);
  const parts = [browser, os, type].filter((part) => part !== "Unknown");

  return parts.length > 0 ? parts.join(" · ") : "Unknown device";
};
