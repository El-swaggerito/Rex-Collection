/**
 * Compress an image file before upload
 * @param file Original image file
 * @param maxSize Max width/height (px)
 * @param quality Compression quality (0–1)
 */
export async function compressImage(
  file: File,
  maxSize = 1200,
  quality = 0.75
): Promise<File> {
  if (!file.type.startsWith('image/')) {
    throw new Error('File is not an image');
  }

  const imageBitmap = await createImageBitmap(file);

  const ratio = Math.min(
    maxSize / imageBitmap.width,
    maxSize / imageBitmap.height,
    1
  );

  const width = Math.round(imageBitmap.width * ratio);
  const height = Math.round(imageBitmap.height * ratio);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas not supported');

  ctx.drawImage(imageBitmap, 0, 0, width, height);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('Compression failed'))),
      'image/jpeg',
      quality
    );
  });

  return new File([blob], file.name.replace(/\.\w+$/, '.jpg'), {
    type: 'image/jpeg',
  });
}
