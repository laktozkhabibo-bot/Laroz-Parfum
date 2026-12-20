/** Resize an uploaded photo to a 900×900 square WebP (fits inside, soft background). */
export async function fileToSquareWebp(file: File, size = 900): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = rej;
      i.src = url;
    });
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#f3ede3";
    ctx.fillRect(0, 0, size, size);
    const s = Math.min(size / img.naturalWidth, size / img.naturalHeight);
    const w = img.naturalWidth * s;
    const h = img.naturalHeight * s;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
    let out = c.toDataURL("image/webp", 0.8);
    if (!out.startsWith("data:image/webp")) out = c.toDataURL("image/jpeg", 0.82);
    return out;
  } finally {
    URL.revokeObjectURL(url);
  }
}
