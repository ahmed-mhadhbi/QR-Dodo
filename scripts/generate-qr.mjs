import QRCode from "qrcode";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
export async function generateQR(destination) {
  const config = JSON.parse(
    await readFile(path.join(root, "business.json"), "utf8"),
  );
  const target = new URL(destination || config.siteUrl);
  if (target.protocol !== "https:")
    throw new Error("The public QR destination must use HTTPS.");
  const url = target.href;
  const directory = path.join(root, "public", "qr");
  await mkdir(directory, { recursive: true });
  const options = {
    errorCorrectionLevel: "Q",
    margin: 4,
    color: { dark: "#111510", light: "#ffffff" },
  };
  await writeFile(
    path.join(directory, "dodo-production.svg"),
    await QRCode.toString(url, { ...options, type: "svg", width: 1024 }),
  );
  await QRCode.toFile(path.join(directory, "dodo-production.png"), url, {
    ...options,
    width: 2048,
  });
  await writeFile(path.join(directory, "destination.txt"), `${url}\n`);
  console.log(`QR generated (SVG + 2048px PNG): ${url}`);
  return url;
}
if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  await generateQR(process.argv[2]);
