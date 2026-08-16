import type { FollowUpTask, Lead } from "./domain";

const DEFAULT_STALE_LEAD_DAYS = 3;

export interface FollowUpPolicy {
  staleLeadDays?: number;
  now?: Date;
}

export function isLeadStale(lead: Lead, policy: FollowUpPolicy = {}): boolean {
  if (lead.stage === "WON" || lead.stage === "LOST") {
    return false;
  }

  const staleLeadDays = policy.staleLeadDays ?? DEFAULT_STALE_LEAD_DAYS;
  const now = policy.now ?? new Date();
  const reference = lead.lastInteractionAt ?? lead.createdAt;
  const elapsedMs = now.getTime() - new Date(reference).getTime();

  return elapsedMs >= staleLeadDays * 24 * 60 * 60 * 1000;
}

export function buildDailyTaskList(tasks: FollowUpTask[], now: Date = new Date()): FollowUpTask[] {
  const dayStart = new Date(now);
  dayStart.setHours(0, 0, 0, 0);

  const dayEnd = new Date(now);
  dayEnd.setHours(23, 59, 59, 999);

  return tasks
    .filter((task) => task.status === "OPEN")
    .filter((task) => {
      const dueAt = new Date(task.dueAt);
      return dueAt >= dayStart && dueAt <= dayEnd;
    })
    .sort((a, b) => new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime());
}

export function suggestNextTask(lead: Lead, assignedUserId: string, now: Date = new Date()): FollowUpTask {
  const dueAt = new Date(now);

  if (lead.stage === "NEW") {
    dueAt.setHours(dueAt.getHours() + 1);
    return makeTask(lead, assignedUserId, "CALL", "First response call", dueAt, now);
  }

  if (lead.stage === "QUALIFIED") {
    dueAt.setDate(dueAt.getDate() + 1);
    return makeTask(lead, assignedUserId, "SITE_VISIT", "Schedule or confirm site visit", dueAt, now);
  }

  dueAt.setDate(dueAt.getDate() + 2);
  return makeTask(lead, assignedUserId, "WHATSAPP", "Follow up with matched properties", dueAt, now);
}

function makeTask(
  lead: Lead,
  assignedUserId: string,
  kind: FollowUpTask["kind"],
  title: string,
  dueAt: Date,
  now: Date
): FollowUpTask {
  return {
    id: `task_${lead.id}_${kind.toLowerCase()}_${now.getTime()}`,
    tenantId: lead.tenantId,
    leadId: lead.id,
    assignedUserId,
    kind,
    status: "OPEN",
    title,
    dueAt: dueAt.toISOString(),
    createdAt: now.toISOString()
  };
}
