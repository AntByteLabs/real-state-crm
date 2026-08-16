import type { Lead, PropertyListing, PropertyMatch } from "./domain";

export interface MatchOptions {
  minimumScore?: number;
}

const DEFAULT_MINIMUM_SCORE = 45;

export function scorePropertyForLead(lead: Lead, property: PropertyListing): PropertyMatch {
  const reasons: string[] = [];
  let score = 0;

  if (property.status !== "ACTIVE") {
    return { leadId: lead.id, propertyId: property.id, score: 0, reasons: ["inactive property"] };
  }

  if (lead.requirement.purpose === property.purpose) {
    score += 15;
    reasons.push("same purpose");
  }

  if (lead.requirement.propertyType === property.propertyType) {
    score += 20;
    reasons.push("matching property type");
  }

  if (
    property.currency === lead.requirement.budget.currency &&
    property.priceMinor >= lead.requirement.budget.minMinor &&
    property.priceMinor <= lead.requirement.budget.maxMinor
  ) {
    score += 25;
    reasons.push("within budget");
  }

  const normalizedAreas = lead.requirement.preferredLocations.map(normalizeLocation);
  if (normalizedAreas.includes(normalizeLocation(property.area)) || normalizedAreas.includes(normalizeLocation(property.city))) {
    score += 25;
    reasons.push("preferred location");
  }

  if (typeof property.bedrooms === "number") {
    const min = lead.requirement.bedroomsMin ?? 0;
    const max = lead.requirement.bedroomsMax ?? Number.MAX_SAFE_INTEGER;
    if (property.bedrooms >= min && property.bedrooms <= max) {
      score += 10;
      reasons.push("bedroom requirement");
    }
  }

  if (!lead.requirement.readyToMoveOnly || property.readyToMove) {
    score += 5;
    reasons.push(property.readyToMove ? "ready to move" : "construction status accepted");
  }

  return {
    leadId: lead.id,
    propertyId: property.id,
    score: Math.min(score, 100),
    reasons
  };
}

export function rankPropertyMatches(
  lead: Lead,
  properties: PropertyListing[],
  options: MatchOptions = {}
): PropertyMatch[] {
  const minimumScore = options.minimumScore ?? DEFAULT_MINIMUM_SCORE;

  return properties
    .map((property) => scorePropertyForLead(lead, property))
    .filter((match) => match.score >= minimumScore)
    .sort((a, b) => b.score - a.score);
}

function normalizeLocation(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}
