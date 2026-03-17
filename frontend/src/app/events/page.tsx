import Link from "next/link";
import { Suspense } from "react";
import type { SearchParams } from "./types";
import { fetchEvents } from "./api";
import { formatEventDate } from "@/lib/date";

async function EventsList({ searchParams }: { searchParams: SearchParams }) {
	const page = searchParams.page ? Number(searchParams.page) : 1;

	const result = await fetchEvents({
		page,
		search: searchParams.search,
		dateFrom: searchParams.dateFrom,
		dateTo: searchParams.dateTo,
	});

	const hasFilters =
		!!searchParams.search || !!searchParams.dateFrom || !!searchParams.dateTo;

	return (
		<div className="space-y-4">
			{result.data.length === 0 ? (
				<div className="rounded-lg border border-dashed border-zinc-300 bg-white p-6 text-center text-sm text-zinc-500">
					{hasFilters
						? "Події за такими критеріями не знайдені."
						: "Подій поки немає."}
				</div>
			) : (
				<ul className="space-y-3">
					{result.data.map((event) => (
						<li
							key={event.id}
							className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
						>
							<Link href={`/events/${event.id}`} className="block space-y-2">
								<div className="flex flex-wrap items-center justify-between gap-2">
									<h2 className="text-base font-semibold text-zinc-900">
										{event.title}
									</h2>
									<span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">
										{formatEventDate(event.date)}
									</span>
								</div>
								<div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
									<span className="rounded-full bg-zinc-50 px-2 py-0.5">
										{event.location}
									</span>
								</div>
								<p className="text-sm text-zinc-600">
									{event.shortDescription}
								</p>
							</Link>
						</li>
					))}
				</ul>
			)}

			{result.totalPages > 1 && (
				<div className="flex items-center justify-between pt-2 text-sm">
					<span className="text-zinc-500">
						Сторінка {result.page} з {result.totalPages}
					</span>
					<div className="flex gap-2">
						<PaginationLink
							label="Попередня"
							page={page - 1}
							disabled={page <= 1}
							searchParams={searchParams}
						/>
						<PaginationLink
							label="Наступна"
							page={page + 1}
							disabled={page >= result.totalPages}
							searchParams={searchParams}
						/>
					</div>
				</div>
			)}
		</div>
	);
}

function PaginationLink(props: {
	label: string;
	page: number;
	disabled: boolean;
	searchParams: SearchParams;
}) {
	if (props.disabled) {
		return (
			<button
				type="button"
				disabled
				className="cursor-not-allowed rounded-full border border-zinc-200 px-3 py-1 text-xs text-zinc-400"
			>
				{props.label}
			</button>
		);
	}

	const params = new URLSearchParams();
	params.set("page", String(props.page));
	if (props.searchParams.search) {
		params.set("search", props.searchParams.search);
	}
	if (props.searchParams.dateFrom) {
		params.set("dateFrom", props.searchParams.dateFrom);
	}
	if (props.searchParams.dateTo) {
		params.set("dateTo", props.searchParams.dateTo);
	}

	return (
		<Link
			href={`/events?${params.toString()}`}
			className="rounded-full border border-zinc-200 px-3 py-1 text-xs text-zinc-700 hover:bg-zinc-50"
		>
			{props.label}
		</Link>
	);
}

function EventsPageShell({ children }: { children: React.ReactNode }) {
	return (
		<div className="min-h-screen bg-zinc-50">
			<header className="border-b border-zinc-200 bg-white">
				<div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
					<Link href="/" className="text-sm font-semibold text-zinc-900">
						Events
					</Link>
					<nav className="text-xs text-zinc-500">
						<Link
							href="/events"
							className="hover:text-zinc-800 text-sm font-bold"
						>
							Події
						</Link>
					</nav>
				</div>
			</header>
			<main className="mx-auto max-w-4xl px-4 py-6">
				<section className="mb-4 space-y-2">
					<h1 className="text-xl font-semibold text-zinc-900">Список подій</h1>
				</section>
				{children}
			</main>
		</div>
	);
}

function EventsFilters({ searchParams }: { searchParams: SearchParams }) {
	const search = searchParams.search ?? "";
	const dateFrom = searchParams.dateFrom ?? "";
	const dateTo = searchParams.dateTo ?? "";

	return (
		<form className="mb-4 grid gap-3 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
			<div className="flex flex-col gap-1">
				<label className="text-xs font-medium text-zinc-700">Назва події</label>
				<input
					name="search"
					defaultValue={search}
					placeholder="Наприклад, JavaScript"
					className="h-9 rounded-md border border-zinc-200 px-2 text-sm text-zinc-900 outline-none focus:border-zinc-400"
				/>
			</div>
			<div className="flex flex-col gap-1">
				<label className="text-xs font-medium text-zinc-700">Дата від</label>
				<input
					type="date"
					name="dateFrom"
					defaultValue={dateFrom}
					className="h-9 rounded-md border border-zinc-200 px-2 text-sm text-zinc-900 outline-none focus:border-zinc-400"
				/>
			</div>
			<div className="flex flex-col gap-1">
				<label className="text-xs font-medium text-zinc-700">Дата до</label>
				<input
					type="date"
					name="dateTo"
					defaultValue={dateTo}
					className="h-9 rounded-md border border-zinc-200 px-2 text-sm text-zinc-900 outline-none focus:border-zinc-400"
				/>
			</div>
			<div className="flex items-end gap-2">
				<button
					type="submit"
					className="h-9 flex-1 rounded-md bg-zinc-900 text-sm font-medium text-white hover:bg-zinc-800"
					formAction="/events"
				>
					Застосувати
				</button>
			</div>
		</form>
	);
}

export default async function EventsPage({
	searchParams,
}: {
	searchParams: Promise<SearchParams>;
}) {
	const resolved = await searchParams;

	return (
		<EventsPageShell>
			<EventsFilters searchParams={resolved} />
			<Suspense
				key={JSON.stringify(resolved)}
				fallback={
					<div className="rounded-lg border border-zinc-200 bg-white p-4 text-sm text-zinc-500">
						Завантаження подій...
					</div>
				}
			>
				<EventsList searchParams={resolved} />
			</Suspense>
		</EventsPageShell>
	);
}
