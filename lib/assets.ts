import fs from "node:fs";
import path from "node:path";

export type OfficialAssetKey =
  | "logoOriginal"
  | "logoTransparent"
  | "monogram"
  | "founderPortrait";

export const OFFICIAL_ASSET_PATHS: Record<OfficialAssetKey, string> = {
  logoOriginal: "/images/nayayam-logo-original.webp",
  logoTransparent: "/images/nayayam-logo-transparent.webp",
  monogram: "/images/nayayam-monogram.webp",
  founderPortrait: "/images/saksham-kaushik.webp",
};

/**
 * Checks at server render / build time whether an official user-supplied
 * asset exists in /public/images/. Returns null if absent so components
 * render an explicit, non-broken, non-fabricated placeholder frame until
 * the authentic file is placed in /public/images/.
 */
export function resolvePublicAsset(publicRelativePath: string): string | null {
  try {
    const cleanRel = publicRelativePath.replace(/^\/+/, "");
    const absPath = path.join(process.cwd(), "public", cleanRel);
    if (fs.existsSync(absPath)) {
      return `/${cleanRel}`;
    }
    return null;
  } catch {
    return null;
  }
}
