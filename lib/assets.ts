import fs from "node:fs";
import path from "node:path";

export type OfficialAssetKey =
  | "logoOriginal"
  | "logoTransparent"
  | "monogram"
  | "founderPortrait";

const OFFICIAL_ASSET_BASENAMES: Record<OfficialAssetKey, string> = {
  logoOriginal: "nayayam-logo-original",
  logoTransparent: "nayayam-logo-transparent",
  monogram: "nayayam-monogram",
  founderPortrait: "saksham-kaushik",
};

const SUPPORTED_IMAGE_EXTENSIONS = [".webp", ".png", ".jpg", ".jpeg"] as const;

export const OFFICIAL_ASSET_PATHS: Record<OfficialAssetKey, string> = {
  logoOriginal: "/images/nayayam-logo-original.webp",
  logoTransparent: "/images/nayayam-logo-transparent.webp",
  monogram: "/images/nayayam-monogram.webp",
  founderPortrait: "/images/saksham-kaushik.webp",
};

/**
 * Checks at server render / build time whether an official user-supplied
 * asset exists in /public/images/ across supported image extensions
 * (.webp, .png, .jpg, .jpeg). Returns null if absent so components can
 * render an explicit placeholder frame until the asset is supplied.
 */
export function resolveOfficialAsset(key: OfficialAssetKey): string | null {
  try {
    const basename = OFFICIAL_ASSET_BASENAMES[key];
    const imagesDir = path.join(process.cwd(), "public", "images");

    for (const ext of SUPPORTED_IMAGE_EXTENSIONS) {
      const candidate = `${basename}${ext}`;
      if (fs.existsSync(path.join(imagesDir, candidate))) {
        return `/images/${candidate}`;
      }
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Checks whether a given /public relative asset path exists on disk,
 * also checking alternate image extensions (.webp, .png, .jpg, .jpeg)
 * when the exact extension is absent.
 */
export function resolvePublicAsset(publicRelativePath: string): string | null {
  try {
    const cleanRel = publicRelativePath.replace(/^\/+/, "");
    const publicDir = path.join(process.cwd(), "public");
    if (fs.existsSync(path.join(publicDir, cleanRel))) {
      return `/${cleanRel}`;
    }

    const parsed = path.posix.parse(cleanRel);
    for (const ext of SUPPORTED_IMAGE_EXTENSIONS) {
      const candidateRel = parsed.dir
        ? `${parsed.dir}/${parsed.name}${ext}`
        : `${parsed.name}${ext}`;
      if (fs.existsSync(path.join(publicDir, candidateRel))) {
        return `/${candidateRel}`;
      }
    }

    return null;
  } catch {
    return null;
  }
}
