/**
 * Adds Cloudinary transformations to an image URL so the browser gets a
 * resized, auto-compressed (WebP/AVIF where supported) version.
 * Non-Cloudinary URLs (e.g. files in /public) are returned unchanged.
 */
export const cld = (url, transform = "f_auto,q_auto") => {
  if (!url || !url.includes("res.cloudinary.com")) return url;
  return url.replace("/upload/", `/upload/${transform}/`);
};
