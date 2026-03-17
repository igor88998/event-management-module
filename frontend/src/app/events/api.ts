import { API_BASE } from "@/lib/api";
import type { EventsResponse, EventDetail, SearchParams } from "./types";

type EventsQuery = {
  page?: number;
  search?: string;
  dateFrom?: string;
  dateTo?: string;
};

export async function fetchEvents(params: EventsQuery): Promise<EventsResponse> {
  const url = new URL("/events", API_BASE);

  if (params.page) url.searchParams.set("page", String(params.page));
  if (params.search) url.searchParams.set("search", params.search);
  if (params.dateFrom) url.searchParams.set("dateFrom", params.dateFrom);
  if (params.dateTo) url.searchParams.set("dateTo", params.dateTo);

  const res = await fetch(url.toString(), { cache: "no-store" });

  if (!res.ok) {
    throw new Error("Failed to load events");
  }

  return res.json();
}

export async function fetchEvent(id: string): Promise<EventDetail> {
  const res = await fetch(`${API_BASE}/events/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to load event");
  }

  return res.json();
}

