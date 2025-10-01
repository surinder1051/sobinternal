import crypto from "crypto";

const ENCRYPTION_SECRET = process.env.NEXT_PUBLIC_NONCE_SECRET;

if (!ENCRYPTION_SECRET || ENCRYPTION_SECRET.length < 16) {
  throw new Error("Missing or invalid ENCRYPTION_SECRET environment variable.");
}

const SECRET_KEY = crypto
  .createHash("sha256")
  .update(ENCRYPTION_SECRET)
  .digest();

/**
 * Encrypts a payload and returns a single string with IV + ciphertext (hex)
//  */
// export function encrypt<T>(data: T): string {
//   const iv = crypto.randomBytes(16);

//   const dataWithTimestamp = {
//     ...data,
//     _timestamp: Date.now(),
//   };

//   const cipher = crypto.createCipheriv("aes-256-cbc", SECRET_KEY, iv);
//   let encrypted = cipher.update(
//     JSON.stringify(dataWithTimestamp),
//     "utf8",
//     "hex"
//   );
//   encrypted += cipher.final("hex");

//   // Combine IV and encrypted text into a single hex string
//   const ivHex = iv.toString("hex");
//   return `${ivHex}:${encrypted}`;
// }

/**
 * Decrypts a string (IV + encrypted data) and checks timestamp freshness
 */
// export function decrypt<T = any>(
//   cipherText: string,
//   allowedTimeInSeconds = 20
// ): T {
//   const [ivHex, encryptedData] = cipherText.split(":");

//   if (!ivHex || !encryptedData) {
//     throw new Error("Invalid encrypted format.");
//   }

//   const iv = Buffer.from(ivHex, "hex");
//   const decipher = crypto.createDecipheriv("aes-256-cbc", SECRET_KEY, iv);

//   let decrypted = decipher.update(encryptedData, "hex", "utf8");
//   decrypted += decipher.final("utf8");

//   const parsed = JSON.parse(decrypted) as Record<string, any>;

//   const timestamp = parsed._timestamp;
//   if (!timestamp || typeof timestamp !== "number") {
//     throw new Error("Decrypted data missing timestamp.");
//   }

//   const now = Date.now();
//   if (Math.abs(now - timestamp) > allowedTimeInSeconds * 1000) {
//     throw new Error("Decrypted data expired.");
//   }

//   delete parsed._timestamp;
//   return parsed as T;
// }