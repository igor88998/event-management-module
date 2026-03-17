import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RegisterModal } from "./register-modal";
import type { EventDetail } from "../types";
import { fetchEvent } from "../api";
import { formatEventDate } from "@/lib/date";

async function EventDetails({ id }: { id: string }) {
	const event = await fetchEvent(id);

	return (
		<div className="space-y-4">
			<div className="flex items-start justify-between gap-4">
				<div className="space-y-1">
					<h1 className="text-xl font-semibold text-zinc-900">{event.title}</h1>
					<div className="flex flex-wrap gap-2 text-sm text-zinc-500">
						<span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">
							{formatEventDate(event.date)}
						</span>
						<span className="rounded-full bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700">
							{event.location}
						</span>
					</div>
				</div>
			</div>

			<p className="text-sm text-zinc-600">{event.shortDescription}</p>

			<div className="rounded-lg border border-zinc-200 bg-white p-4 text-sm leading-relaxed text-zinc-700 shadow-sm">
				{event.description}
			</div>

			<RegisterModal eventId={event.id} />
		</div>
	);
}

export default async function EventPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const resolved = await params;

	return (
		<div className="min-h-screen bg-zinc-50">
			<header className="border-b border-zinc-200 bg-white">
				<div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
					<Link
						href="/events"
						className="text-sm flex items-center gap-2 font-semibold text-zinc-500 hover:text-zinc-800"
					>
						<span className="text-xs  font-bold">←</span>
						<span className="text-sm font-semibold ">До списку подій</span>
					</Link>
				</div>
			</header>
			<main className="mx-auto max-w-3xl px-4 py-6">
				<Suspense
					fallback={
						<div className="rounded-lg border border-zinc-200 bg-white p-4 text-sm text-zinc-500">
							Завантаження події...
						</div>
					}
				>
					<EventDetails id={resolved.id} />
				</Suspense>
			</main>
		</div>
	);
}
