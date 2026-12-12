export function applyPreviewEnabled(flag: string | undefined) {
  return flag === "1" && process.env.VERCEL_ENV !== "production";
}
