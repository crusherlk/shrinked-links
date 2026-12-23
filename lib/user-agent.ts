export type DeviceType = "Desktop" | "Mobile" | "Tablet" | "Bot" | "Unknown";

export interface DeviceInfo {
  browser: string;
  os: string;
  type: DeviceType;
}

export const parseUserAgent = (
  userAgent: string | null | undefined,
): DeviceInfo => {
  if (!userAgent?.trim()) {
    return { browser: "Unknown", os: "Unknown", type: "Unknown" };
  }

  const type: DeviceType =
    /bot|crawler|spider|crawling|slurp|bingpreview|facebookexternalhit/i.test(
      userAgent,
    )
      ? "Bot"
      : /ipad|tablet|playbook|silk/i.test(userAgent)
        ? "Tablet"
        : /mobi|iphone|ipod|windows phone/i.test(userAgent)
          ? "Mobile"
          : /windows nt|macintosh|mac os x|x11|linux|cros/i.test(userAgent)
            ? "Desktop"
            : "Unknown";

  const os = /iphone|ipad|ipod/i.test(userAgent)
    ? "iOS"
    : /android/i.test(userAgent)
      ? "Android"
      : /windows phone/i.test(userAgent)
        ? "Windows Phone"
        : /windows nt/i.test(userAgent)
          ? "Windows"
          : /macintosh|mac os x/i.test(userAgent)
            ? "macOS"
            : /cros/i.test(userAgent)
              ? "ChromeOS"
              : /linux|x11/i.test(userAgent)
                ? "Linux"
                : "Unknown";

  const browser = /edg(e|a|ios)?\//i.test(userAgent)
    ? "Edge"
    : /opr\/|opera/i.test(userAgent)
      ? "Opera"
      : /firefox\/|fxios/i.test(userAgent)
        ? "Firefox"
        : /chrome\/|crios/i.test(userAgent)
          ? "Chrome"
          : /safari\//i.test(userAgent)
            ? "Safari"
            : /curl\//i.test(userAgent)
              ? "curl"
              : "Unknown";

  return { browser, os, type };
};

export const describeDevice = (userAgent: string | null | undefined) => {
  const { browser, os, type } = parseUserAgent(userAgent);
  const parts = [browser, os, type].filter((part) => part !== "Unknown");

  return parts.length > 0 ? parts.join(" · ") : "Unknown device";
};
