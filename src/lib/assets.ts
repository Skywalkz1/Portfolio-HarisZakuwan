export function normalizeBasePath(raw?: string): string {
  const stripped = raw?.trim().replace(/^\/+|\/+$/g, '') ?? '';
  return stripped ? `/${stripped}` : '';
}

export function withBasePath(assetPath: string): string {
  const trimmed = assetPath.trim();
  if (/^(https?:|mailto:|tel:|data:)/i.test(trimmed)) {
    return trimmed;
  }

  const basePath = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);
  const normalizedAsset = `/${trimmed.replace(/^\/+/, '')}`;

  if (
    basePath &&
    (normalizedAsset === basePath || normalizedAsset.startsWith(`${basePath}/`))
  ) {
    return normalizedAsset;
  }

  return `${basePath}${normalizedAsset}`;
}

export function collectMediaImages(
  primary?: string,
  extra?: string[],
): string[] {
  return Array.from(new Set([...(primary ? [primary] : []), ...(extra ?? [])]));
}
