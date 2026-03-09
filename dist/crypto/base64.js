/**
 * Base64url-encode octets per RFC 7636 Appendix A
 * @param buffer The octets to encode
 * @returns Base64url encoded string without padding
 */
export function base64urlEncode(buffer) {
    // btoa is deprecated in Node.js but is used here for web browser compatibility
    // (which has no good replacement yet, see also https://github.com/whatwg/html/issues/6811)
    const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
    return btoa(String.fromCharCode(...bytes))
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=/g, "");
}
//# sourceMappingURL=base64.js.map