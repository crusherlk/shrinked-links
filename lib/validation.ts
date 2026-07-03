export const isValidUrl = (string: string) => {
  try {
    const url = new URL(string);

    if (url.protocol !== "https:") return false;
    if (
      ["localhost", "127.0.0.1", process.env.NEXT_PUBLIC_HOSTNAME].includes(
        url.hostname,
      )
    )
      return false;

    return true;
  } catch (error) {
    return false;
  }
};
