/**
 * Web3Forms public access key for routing feedback submissions to Proton Mail.
 *
 * Note: Web3Forms access keys are public by design (safe for static sites):
 * they only allow sending form payloads to the single pre-verified inbox and
 * never expose the destination email address in HTML or network requests.
 *
 * Generate at https://web3forms.com using marketindices@proton.me, then paste
 * the UUID below (or set VITE_WEB3FORMS_ACCESS_KEY at build time).
 */
export const WEB3FORMS_ACCESS_KEY: string =
  (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim() ||
  "db265370-336c-4515-a38e-c7fcc55f1a24";

export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
