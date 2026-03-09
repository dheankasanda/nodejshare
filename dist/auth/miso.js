import { generatePkceCodePair } from "./pkce.js";
import { generateRandomString } from "../crypto/random.js";
export async function authenticate(target_url, client_id, redirect_uri, url_params = null) {
    const state = await generateRandomString(43);
    const nonce = await generateRandomString(43);
    const pkceChallengeCodePair = await generatePkceCodePair();
    if (!sessionStorage) {
        throw new Error("Session storage is needed for this to run");
    }
    // simpan ke sessionStorage untuk nanti verifikasi
    sessionStorage.setItem("miso_code_verifier", pkceChallengeCodePair.code_verifier);
    sessionStorage.setItem("miso_state", state);
    sessionStorage.setItem("miso_nonce", nonce);
    if (!url_params) {
        url_params = new URLSearchParams();
    }
    url_params.append("redirect_uri", redirect_uri);
    url_params.append("client_id", client_id);
    url_params.append("state", state);
    url_params.append("nonce", nonce);
    url_params.append("code_challenge", pkceChallengeCodePair.code_challenge);
    url_params.append("code_challenge_method", "S256");
    url_params.append("scope", "openid profile authorizer access:miso");
    window.location.href = `${target_url}?${url_params.toString()}`;
}
//# sourceMappingURL=miso.js.map