export type PKCEChallengeCodePairType = {
    code_challenge: string;
    code_verifier: string;
    code_challenge_method: PKCEChallengeMethod;
};
export type PKCEChallengeMethod = "S256" | "plain";
export declare function generatePkceCodePair(length?: number, method?: PKCEChallengeMethod): Promise<PKCEChallengeCodePairType>;
export declare function generatePkceCodeVerifier(length?: number): Promise<string>;
export declare function generatePkceCodeChallenge(code_verifier: string, method?: PKCEChallengeMethod): Promise<string>;
export declare function verifyPkceCode(code_verifier: string, code_challenge: string, method?: PKCEChallengeMethod): Promise<boolean>;
//# sourceMappingURL=pkce.d.ts.map