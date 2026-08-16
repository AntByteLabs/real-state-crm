import type { FollowUpTask, Lead, PropertyListing, PropertyMatch, VisitorEvent } from "@estatecrm/core";

export interface ApiEnvelope<T> {
  data: T;
  meta: {
    requestId: string;
  };
}

export interface ApiErrorEnvelope {
  error: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
  meta: {
    requestId: string;
  };
}

export interface DashboardSnapshot {
  leads: Lead[];
  properties: PropertyListing[];
  tasks: FollowUpTask[];
  hotSignals: Array<{
    leadId: string;
    propertyId: string;
    score: number;
    reason: string;
  }>;
}

export interface LeadCreateInput {
  fullName: string;
  phone: string;
  email?: string;
  source: Lead["source"];
  requirement: Lead["requirement"];
}

export interface TrackingEventInput {
  tenantPublicKey: string;
  event: Omit<VisitorEvent, "id" | "tenantId" | "occurredAt"> & {
    occurredAt?: string;
  };
}

export interface EstateCrmClientOptions {
  baseUrl: string;
  accessToken?: string;
  fetchImpl?: typeof fetch;
}

export class EstateCrmClient {
  private readonly baseUrl: string;
  private readonly accessToken?: string;
  private readonly fetchImpl: typeof fetch;

  constructor(options: EstateCrmClientOptions) {
    this.baseUrl = options.baseUrl.replace(/\/$/, "");
    this.accessToken = options.accessToken;
    this.fetchImpl = options.fetchImpl ?? fetch;
  }

  dashboard(): Promise<DashboardSnapshot> {
    return this.get<DashboardSnapshot>("/dashboard");
  }

  createLead(input: LeadCreateInput): Promise<Lead> {
    return this.post<Lead>("/leads", input);
  }

  propertyMatches(leadId: string): Promise<PropertyMatch[]> {
    return this.get<PropertyMatch[]>(`/leads/${encodeURIComponent(leadId)}/matches`);
  }

  track(input: TrackingEventInput): Promise<{ accepted: true }> {
    return this.post<{ accepted: true }>("/track", input, false);
  }

  private get<T>(path: string): Promise<T> {
    return this.request<T>(path, { method: "GET" });
  }

  private post<T>(path: string, body: unknown, authenticated = true): Promise<T> {
    return this.request<T>(path, {
      method: "POST",
      body: JSON.stringify(body),
      headers: {
        "content-type": "application/json",
        ...(authenticated ? this.authHeaders() : {})
      }
    });
  }

  private async request<T>(path: string, init: RequestInit): Promise<T> {
    const response = await this.fetchImpl(`${this.baseUrl}${path}`, {
      ...init,
      headers: {
        ...(init.headers ?? {}),
        ...this.authHeaders()
      }
    });

    const payload = (await response.json()) as ApiEnvelope<T> | ApiErrorEnvelope;

    if (!response.ok || "error" in payload) {
      const error = "error" in payload ? payload.error : { code: "http.error", message: response.statusText };
      throw new Error(`${error.code}: ${error.message}`);
    }

    return payload.data;
  }

  private authHeaders(): HeadersInit {
    return this.accessToken ? { authorization: `Bearer ${this.accessToken}` } : {};
  }
}
