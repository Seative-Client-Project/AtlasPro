// Optional photos exported from Figma (Version 4). Drop JPG/PNG files into
// src/assets/photos/ using these names and they are picked up automatically:
//   designer-account.jpg  nino-beridze.jpg
//   batumi-boulevard-shop.jpg  central-park-kiosk.jpg  city-mall-popup.jpg
// Until then, components render initials / icon fallbacks.
const files = import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }) as Record<string, string>;

export function photo(name: string): string | undefined {
  if (!name) return undefined;
  const hit = Object.entries(files).find(([path]) => path.split('/').pop()!.replace(/\.\w+$/, '') === name);
  return hit?.[1];
}
