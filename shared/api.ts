/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both sides
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

/**
 * Site-level roles (global, per user)
 */
export type SiteRole = "user" | "moderator" | "admin" | "founder";

/**
 * Panel-level roles (per license/game panel)
 */
export type PanelRole = "viewer" | "moderator" | "admin" | "owner";

/**
 * User document in Firestore
 */
export interface UserDoc {
  uid: string;
  email: string;
  siteRole: SiteRole;
  linkedLicenses: string[]; // license keys
  createdAt: number;
}

/**
 * License document in Firestore
 */
export interface LicenseDoc {
  key: string;
  active: boolean;
  ownerUid: string;
  type: "standard" | "restricted" | "demo";
  permissions: string[];
  createdAt: number;
  activatedAt?: number;
}

/**
 * Panel access document (user has access to a panel with a role)
 */
export interface PanelAccessDoc {
  userId: string;
  licenseKey: string;
  panelRole: PanelRole;
  grantedAt: number;
  grantedBy: string; // uid of who granted access
}

/**
 * Share link document (temporary access via token)
 */
export interface ShareLinkDoc {
  token: string;
  licenseKey: string;
  passwordHash: string;
  passwordSalt: string;
  panelRole: PanelRole;
  expiresAt: number;
  createdAt: number;
  createdBy: string; // uid
  claimedBy: string | null; // uid of who used the link
  claimedAt: number | null;
}
