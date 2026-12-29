export function formatJson(input: string) {
  return JSON.stringify(JSON.parse(input), null, 2);
}
export function encodeBase64(input: string) {
  const bytes = new TextEncoder().encode(input);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}
export function decodeBase64(input: string) {
  return new TextDecoder("utf-8", { fatal: true }).decode(
    Uint8Array.from(atob(input), (c) => c.charCodeAt(0)),
  );
}
export function decodeJwt(input: string) {
  const parts = input.trim().split(".");
  if (parts.length !== 3)
    throw Error("Expected a JWT with three dot-separated segments.");
  const decode = (value: string) =>
    JSON.parse(
      decodeBase64(
        value
          .replace(/-/g, "+")
          .replace(/_/g, "/")
          .padEnd(Math.ceil(value.length / 4) * 4, "="),
      ),
    );
  return JSON.stringify(
    {
      header: decode(parts[0]),
      payload: decode(parts[1]),
      signatureVerified: false,
    },
    null,
    2,
  );
}
export function convertText(mode: string, input: string) {
  switch (mode) {
    case "JSON format":
      return formatJson(input);
    case "JWT decode":
      return decodeJwt(input);
    case "Base64 encode":
      return encodeBase64(input);
    case "Base64 decode":
      return decodeBase64(input);
    case "URL encode":
      return encodeURIComponent(input);
    case "URL decode":
      return decodeURIComponent(input);
    default:
      throw Error("Unknown conversion.");
  }
}
