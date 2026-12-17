import { ASSETS, STORY_FRAMES } from '../constants/assets';

const cachedImages: HTMLImageElement[] = [];
let preloadPromise: Promise<void> | null = null;

function preloadSingle(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(finish, finish);
      } else {
        finish();
      }
    };
    img.onerror = finish;
    img.src = src;
    cachedImages.push(img);

    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        img.decode().then(finish, finish);
      } else {
        finish();
      }
    }
  });
}

/**
 * Preloads and decodes all invitation and story gallery images on initial mount
 * so opening the card and scrolling the gallery animate smoothly without stalls.
 */
export function preloadAllImages(timeoutMs = 12000): Promise<void> {
  if (preloadPromise) return preloadPromise;

  const urls = Array.from(
    new Set<string>([
      ...STORY_FRAMES.flatMap((f) => (f.image ? [f.image] : [])),
      ...Object.values(ASSETS),
    ]),
  );

  const allDone = Promise.all(urls.map(preloadSingle)).then(() => undefined);
  const timeout = new Promise<void>((resolve) => {
    window.setTimeout(resolve, timeoutMs);
  });

  preloadPromise = Promise.race([allDone, timeout]);
  return preloadPromise;
}
