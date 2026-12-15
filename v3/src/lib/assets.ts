// Photos exported from Figma (Version 2), resized for the web.
const files = import.meta.glob('../assets/photos/*.jpg', { eager: true, import: 'default' }) as Record<string, string>;

export function photo(name: string): string | undefined {
  return files[`../assets/photos/${name}.jpg`];
}
