export async function getCrypto(): Promise<Crypto> {
  if (typeof globalThis.crypto !== "undefined") {
    return globalThis.crypto;
  }

  const { webcrypto } = await import("node:crypto");
  return webcrypto as unknown as Crypto;
}
