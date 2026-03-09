import { getCrypto } from "./index.js";
export async function generateRandomString(length) {
    const crypto = await getCrypto();
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~";
    let result = "";
    const randomValues = crypto.getRandomValues(new Uint8Array(length));
    for (const value of randomValues) {
        result += characters[value % characters.length];
    }
    return result;
}
export async function generateRandomNumber(max, min = 0) {
    return Math.random() * (max - min) + min;
}
//# sourceMappingURL=random.js.map