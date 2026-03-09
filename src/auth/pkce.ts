import { generateRandomString } from "../crypto/random.js";
import { getCrypto } from "../crypto/index.js";
import { base64urlEncode } from "../crypto/base64.js";

export type PKCEChallengeCodePairType = {
  code_challenge: string;
  code_verifier: string;
  code_challenge_method: PKCEChallengeMethod;
};

export type PKCEChallengeMethod = "S256" | "plain";

export async function generatePkceCodePair(
  length: number = 43,
  method: PKCEChallengeMethod = "S256",
): Promise<PKCEChallengeCodePairType> {
  const codeVerifier = await generatePkceCodeVerifier(length);

  return {
    code_verifier: codeVerifier,
    code_challenge: await generatePkceCodeChallenge(codeVerifier, method),
    code_challenge_method: method,
  };
}

export async function generatePkceCodeVerifier(
  length: number = 43,
): Promise<string> {
  if (length < 43 || length > 128) {
    throw new Error(
      `Expected a length between 43 and 128. Received ${length}.`,
    );
  }

  return await generateRandomString(length);
}

export async function generatePkceCodeChallenge(
  code_verifier: string,
  method: PKCEChallengeMethod = "S256",
): Promise<string> {
  if (method === "plain") {
    return code_verifier;
  }
  if (method !== "S256") {
    throw new Error(`Unsupported PKCE challenge method: ${method}`);
  }

  const buffer = await (
    await getCrypto()
  ).subtle.digest("SHA-256", new TextEncoder().encode(code_verifier));

  return base64urlEncode(buffer);
}

export async function verifyPkceCode(
  code_verifier: string,
  code_challenge: string,
  method: PKCEChallengeMethod = "S256",
): Promise<boolean> {
  const compare = await generatePkceCodeChallenge(code_verifier, method);

  return code_challenge === compare;
}
