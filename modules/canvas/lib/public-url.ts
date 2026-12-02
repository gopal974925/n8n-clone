export function getPublicBaseUrl(): string {
  return (
    process.env.NEXT_PUBLIC_APP_URL ??
    process.env.NEXT_PUBLIC_NGROK_URL ??
    ""
  ).replace(/\/$/, "");
}
