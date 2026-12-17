export type BulletMode = "asterisk-to-dash" | "dash-to-asterisk";

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function convertBullets(text: string, mode: BulletMode): string {
  const sourceBullet = mode === "asterisk-to-dash" ? "*" : "-";
  const targetBullet = mode === "asterisk-to-dash" ? "-" : "*";
  const pattern = new RegExp(
    `^(\\s*)(${escapeRegex(sourceBullet)})(\\s+)`,
    "gm",
  );

  return text.replace(
    pattern,
    (_match, indent: string, _bullet: string, spacing: string) => {
      return `${indent}${targetBullet}${spacing}`;
    },
  );
}
