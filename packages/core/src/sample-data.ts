import type { FollowUpTask, Lead, PropertyListing, VisitorEvent } from "./domain";
import { suggestNextTask } from "./followups";

const now = new Date("2026-08-06T09:00:00.000Z");

export const sampleLeads: Lead[] = [
  {
    id: "lead_ktm_001",
    tenantId: "tenant_demo",
    assignedAgentId: "user_agent_001",
    fullName: "Aarav Sharma",
    phone: "+9779800000001",
    email: "aarav@example.com",
    source: "WEBSITE",
    stage: "NEW",
    requirement: {
      purpose: "BUY",
      propertyType: "APARTMENT",
      budget: { minMinor: 900000000, maxMinor: 1400000000, currency: "NPR" },
      preferredLocations: ["Lalitpur", "Jhamsikhel"],
      bedroomsMin: 2,
      bedroomsMax: 3,
      readyToMoveOnly: true
    },
    createdAt: "2026-08-06T07:30:00.000Z"
  },
  {
    id: "lead_ktm_002",
    tenantId: "tenant_demo",
    assignedAgentId: "user_agent_002",
    fullName: "Nisha Gurung",
    phone: "+9779800000002",
    source: "REFERRAL",
    stage: "QUALIFIED",
    requirement: {
      purpose: "RENT",
      propertyType: "OFFICE",
      budget: { minMinor: 8000000, maxMinor: 18000000, currency: "NPR" },
      preferredLocations: ["Thamel", "Lazimpat"]
    },
    lastInteractionAt: "2026-08-04T05:45:00.000Z",
    nextFollowUpAt: "2026-08-06T11:00:00.000Z",
    createdAt: "2026-08-03T04:20:00.000Z"
  }
];

export const sampleProperties: PropertyListing[] = [
  {
    id: "prop_ltp_001",
    tenantId: "tenant_demo",
    title: "Ready 3BHK apartment near Jhamsikhel",
    purpose: "BUY",
    propertyType: "APARTMENT",
    status: "ACTIVE",
    city: "Lalitpur",
    area: "Jhamsikhel",
    location: { latitude: 27.6766, longitude: 85.3154 },
    priceMinor: 1250000000,
    currency: "NPR",
    bedrooms: 3,
    readyToMove: true,
    images: [],
    createdAt: "2026-08-01T03:00:00.000Z"
  },
  {
    id: "prop_ktm_002",
    tenantId: "tenant_demo",
    title: "Serviced office floor in Lazimpat",
    purpose: "RENT",
    propertyType: "OFFICE",
    status: "ACTIVE",
    city: "Kathmandu",
    area: "Lazimpat",
    location: { latitude: 27.7172, longitude: 85.3191 },
    priceMinor: 15000000,
    currency: "NPR",
    readyToMove: true,
    images: [],
    createdAt: "2026-08-02T03:00:00.000Z"
  }
];

export const sampleTasks: FollowUpTask[] = sampleLeads.map((lead) =>
  suggestNextTask(lead, lead.assignedAgentId ?? "user_agent_001", now)
);

export const sampleVisitorEvents: VisitorEvent[] = [
  {
    id: "evt_001",
    tenantId: "tenant_demo",
    sessionId: "sess_001",
    leadId: "lead_ktm_001",
    propertyId: "prop_ltp_001",
    type: "PROPERTY_VIEW",
    path: "/properties/prop_ltp_001",
    city: "Lalitpur",
    region: "Bagmati",
    country: "NP",
    durationSeconds: 55,
    occurredAt: "2026-08-06T07:40:00.000Z"
  },
  {
    id: "evt_002",
    tenantId: "tenant_demo",
    sessionId: "sess_001",
    leadId: "lead_ktm_001",
    propertyId: "prop_ltp_001",
    type: "PROPERTY_VIEW",
    path: "/properties/prop_ltp_001",
    city: "Lalitpur",
    region: "Bagmati",
    country: "NP",
    durationSeconds: 75,
    occurredAt: "2026-08-06T08:30:00.000Z"
  }
];
