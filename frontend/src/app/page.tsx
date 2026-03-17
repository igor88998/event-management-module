export default function Home() {
	return (
		<div className="flex min-h-screen items-center justify-center bg-zinc-50">
			<main className="mx-auto flex w-full max-w-xl flex-col items-center gap-4 px-4 text-center">
				<h1 className="text-2xl font-semibold text-zinc-900">Модуль подій</h1>
				<a
					href="/events"
					className="mt-2 inline-flex h-10 items-center justify-center rounded-md bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-800"
				>
					Перейти до списку подій
				</a>
			</main>
		</div>
	);
}
