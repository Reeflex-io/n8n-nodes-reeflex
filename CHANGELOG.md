# Changelog

## 0.1.2 - 2026-07-14

- **Moved to a dedicated repository** (`Reeflex-io/n8n-nodes-reeflex`) so the
  n8n Creator Portal verification pre-check can locate the credential file
  (`credentials/ReeflexApi.credentials.ts`) at the repository root. Previously
  the node lived in a subdirectory of the `Reeflex-io/reeflex` monorepo, which
  the root-anchored vetting could not resolve ("Can't find credential file in
  repo"). **No functional change** to the node or the `Reeflex API` credential.
  Published via GitHub Actions with an npm provenance attestation.

## 0.1.1 - 2026-07-06

- First npm release published through CI with an npm provenance attestation.

## 0.1.0 - 2026-07-05

- Initial release: the **Reeflex Gate** node (Allowed / Held for Approval /
  Denied outputs) + the **Reeflex API** credential + demo workflows against the
  public eval endpoint.
