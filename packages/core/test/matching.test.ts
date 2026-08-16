import { describe, expect, it } from "vitest";
import { buildDailyTaskList, detectHotLeadSignals, rankPropertyMatches, sampleLeads, sampleProperties, sampleTasks, sampleVisitorEvents } from "../src";

describe("property matching", () => {
  it("ranks active properties by lead requirement fit", () => {
    const matches = rankPropertyMatches(sampleLeads[0], sampleProperties);

    expect(matches[0]?.propertyId).toBe("prop_ltp_001");
    expect(matches[0]?.score).toBeGreaterThanOrEqual(80);
  });
});

describe("follow up tasks", () => {
  it("returns open tasks due today in due time order", () => {
    const tasks = buildDailyTaskList(sampleTasks, new Date("2026-08-06T10:00:00.000Z"));

    expect(tasks).toHaveLength(2);
    expect(tasks[0]?.status).toBe("OPEN");
  });
});

describe("visitor tracking", () => {
  it("detects repeated property interest for known leads", () => {
    const signals = detectHotLeadSignals(sampleVisitorEvents);

    expect(signals[0]).toMatchObject({
      leadId: "lead_ktm_001",
      propertyId: "prop_ltp_001",
      reason: "repeat property interest"
    });
  });
});
