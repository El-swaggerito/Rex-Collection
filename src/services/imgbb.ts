export async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const res = reader.result as string;
      const base64 = res.split(',')[1] || res;
      resolve(base64);
    };

    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function getImgbbEnv(): string {
  return import.meta.env.VITE_IMGBB_API_KEY;
}

export async function uploadToImgbb(
  file: File,
  apiKey?: string
): Promise<string> {
  const key = apiKey ?? getImgbbEnv();

  if (!key) {
    throw new Error('IMGBB API key missing');
  }

  const base64 = await fileToBase64(file);

  const formData = new FormData();
  formData.append('key', key);
  formData.append('image', base64);

  const res = await fetch('https://api.imgbb.com/1/upload', {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    throw new Error(`IMGBB upload failed (${res.status})`);
  }

  const json = await res.json();

  const url: string | undefined =
    json?.data?.display_url ?? json?.data?.url;

  if (!url) {
    throw new Error('IMGBB response missing URL');
  }

  return url;
}
