/**
 * Project photography sourced from https://istamehrazan.com/portfolio
 * (downloaded, resized to max 1800px and converted to webp).
 */

/** Cover used for the 11 cards of the /projects index (order matches content). */
export const projectCardImages: string[] = [
  "/media/ista/projects/p02.webp", // 01 HQ — office / commercial
  "/media/ista/projects/g09.webp", // 02 commercial complex
  "/media/ista/projects/p16.webp", // 03 bank retrofit
  "/media/ista/projects/p01.webp", // 04 office building
  "/media/ista/projects/p14.webp", // 05 residential tower
  "/media/ista/projects/p06.webp", // 06 residences
  "/media/ista/projects/p07.webp", // 07 villa village
  "/media/ista/projects/p08.webp", // 08 residences
  "/media/ista/projects/p11.webp", // 09 industrial plant
  "/media/ista/projects/p10.webp", // 10 clinic
  "/media/ista/projects/p15.webp", // 11 school complex
];

/** Real project photos for the /our-work grid, keyed by card number (۰۱…۱۲). */
const OUR_WORK_IMAGES: Record<string, string> = {
  "01": "/media/ista/projects/g03.webp", // Karimi residence
  "02": "/media/ista/site-dasi.webp", // Dasi villa
  "03": "/media/ista/site-mahmoudi.jpg", // Mahmoudi villa
  "04": "/media/ista/site-hartouni.jpg", // Hartouni interior
  "05": "/media/ista/site-almasi.jpg", // Almasi suite
  "06": "/media/ista/projects/g09.webp", // Karimi facade
  "07": "/media/ista/projects/p06.webp", // Hedayati facade
  "08": "/media/ista/projects/p12.webp", // Salar villa
  "09": "/media/ista/projects/p13.webp", // Bolandraftar villa
  "10": "/media/ista/projects/g11.webp", // Heidari duplex
  "11": "/media/ista/projects/p09.webp", // Gholi flat
  "12": "/media/ista/projects/g12.webp", // Bridal boutique
};

const toLatinDigits = (value: string) =>
  value.replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0)).replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));

export function ourWorkImage(number: string): string {
  const key = toLatinDigits(number).padStart(2, "0");
  return OUR_WORK_IMAGES[key] ?? "/media/ista/projects/g01.webp";
}

/** Gallery sets for the short project pages, keyed by slug. */
export const shortProjectImages: Record<string, string[]> = {
  "dasi-villa": ["/media/ista/site-dasi.webp", "/media/ista/projects/g07.webp", "/media/ista/projects/g08.webp"],
  "hartouni-interior": ["/media/ista/site-hartouni.jpg", "/media/ista/projects/g05.webp", "/media/ista/projects/g04.webp"],
  "karimi-residence": ["/media/ista/site-karimi.jpg", "/media/ista/projects/g01.webp", "/media/ista/projects/g02.webp"],
  "mahmoudi-villa": ["/media/ista/site-mahmoudi.jpg", "/media/ista/projects/g10.webp", "/media/ista/projects/p12.webp"],
};

export const caseGallery = ["/media/ista/projects/p01.webp", "/media/ista/projects/g12.webp", "/media/ista/projects/g02.webp"];
