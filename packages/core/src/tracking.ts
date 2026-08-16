import type { VisitorEvent } from "./domain";

export interface HotLeadSignal {
  leadId: string;
  propertyId: string;
  score: number;
  reason: string;
}

export function detectHotLeadSignals(events: VisitorEvent[]): HotLeadSignal[] {
  const propertyViewsByLead = new Map<string, VisitorEvent[]>();

  for (const event of events) {
    if (event.type !== "PROPERTY_VIEW" || !event.leadId || !event.propertyId) {
      continue;
    }

    const key = `${event.leadId}:${event.propertyId}`;
    const current = propertyViewsByLead.get(key) ?? [];
    current.push(event);
    propertyViewsByLead.set(key, current);
  }

  return Array.from(propertyViewsByLead.entries())
    .map(([key, views]) => {
      const [leadId, propertyId] = key.split(":");
      const totalDuration = views.reduce((sum, view) => sum + (view.durationSeconds ?? 0), 0);
      const repeatScore = views.length >= 2 ? 60 : 25;
      const durationScore = Math.min(Math.floor(totalDuration / 30) * 10, 40);

      return {
        leadId,
        propertyId,
        score: Math.min(repeatScore + durationScore, 100),
        reason: views.length >= 2 ? "repeat property interest" : "single high-intent property view"
      };
    })
    .filter((signal) => signal.score >= 60)
    .sort((a, b) => b.score - a.score);
}
