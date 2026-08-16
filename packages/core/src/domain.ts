export const leadStages = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "SITE_VISIT_SCHEDULED",
  "NEGOTIATION",
  "WON",
  "LOST",
  "DORMANT"
] as const;

export type LeadStage = (typeof leadStages)[number];

export const propertyTypes = [
  "APARTMENT",
  "HOUSE",
  "COMMERCIAL",
  "LAND",
  "OFFICE",
  "RETAIL"
] as const;

export type PropertyType = (typeof propertyTypes)[number];

export const propertyPurposes = ["BUY", "RENT"] as const;
export type PropertyPurpose = (typeof propertyPurposes)[number];

export const propertyStatuses = [
  "DRAFT",
  "ACTIVE",
  "RESERVED",
  "SOLD",
  "RENTED",
  "INACTIVE"
] as const;

export type PropertyStatus = (typeof propertyStatuses)[number];

export const taskKinds = ["CALL", "WHATSAPP", "SMS", "EMAIL", "SITE_VISIT", "DOCUMENT", "NEGOTIATION"] as const;
export type TaskKind = (typeof taskKinds)[number];

export const taskStatuses = ["OPEN", "DONE", "SKIPPED", "OVERDUE"] as const;
export type TaskStatus = (typeof taskStatuses)[number];

export const tenantRoles = ["OWNER", "TEAM_LEAD", "AGENT", "SUPPORT", "READONLY"] as const;
export type TenantRole = (typeof tenantRoles)[number];

export type CurrencyCode = "NPR" | "INR" | "USD";

export interface MoneyRange {
  minMinor: number;
  maxMinor: number;
  currency: CurrencyCode;
}

export interface GeoPoint {
  latitude: number;
  longitude: number;
}

export interface LeadRequirement {
  purpose: PropertyPurpose;
  propertyType: PropertyType;
  budget: MoneyRange;
  preferredLocations: string[];
  bedroomsMin?: number;
  bedroomsMax?: number;
  readyToMoveOnly?: boolean;
}

export interface Lead {
  id: string;
  tenantId: string;
  assignedAgentId?: string;
  fullName: string;
  phone: string;
  alternatePhone?: string;
  email?: string;
  source: "WEBSITE" | "REFERRAL" | "WALK_IN" | "SOCIAL" | "IMPORT" | "MANUAL";
  stage: LeadStage;
  requirement: LeadRequirement;
  lastInteractionAt?: string;
  nextFollowUpAt?: string;
  createdAt: string;
}

export interface PropertyListing {
  id: string;
  tenantId: string;
  title: string;
  purpose: PropertyPurpose;
  propertyType: PropertyType;
  status: PropertyStatus;
  city: string;
  area: string;
  location?: GeoPoint;
  priceMinor: number;
  currency: CurrencyCode;
  bedrooms?: number;
  readyToMove: boolean;
  images: string[];
  createdAt: string;
}

export interface PropertyMatch {
  leadId: string;
  propertyId: string;
  score: number;
  reasons: string[];
}

export interface FollowUpTask {
  id: string;
  tenantId: string;
  leadId: string;
  assignedUserId: string;
  kind: TaskKind;
  status: TaskStatus;
  title: string;
  dueAt: string;
  createdAt: string;
}

export interface VisitorEvent {
  id: string;
  tenantId: string;
  sessionId: string;
  leadId?: string;
  propertyId?: string;
  type: "PAGE_VIEW" | "PROPERTY_VIEW" | "LEAD_CAPTURE";
  path: string;
  city?: string;
  region?: string;
  country?: string;
  durationSeconds?: number;
  occurredAt: string;
}
