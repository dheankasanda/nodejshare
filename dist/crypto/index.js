export async function getCrypto() {
    if (typeof globalThis.crypto !== "undefined") {
        return globalThis.crypto;
    }
    const { webcrypto } = await import("node:crypto");
    return webcrypto;
}
//# sourceMappingURL=index.js.map