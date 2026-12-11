import type { AchievementRowProps } from '../types/notebook.types';

export default function AchievementRow({ achievement: a }: AchievementRowProps) {
	return (
		<li className="reveal border-ink-line/20 grid gap-x-10 gap-y-2 border-b py-5 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
			<p className="text-ink flex items-baseline gap-2.5 text-[1rem] leading-snug font-semibold">
				<span aria-hidden className="size-2 shrink-0 translate-y-[-1px] rounded-full bg-(--pen)" />
				{a.placement}
			</p>
			<div>
				<p className="flex flex-wrap items-baseline justify-between gap-x-6">
					<span className="text-ink text-[0.98rem] font-medium">
						{a.name}
						{a.organizer && <span className="text-ink-muted font-normal"> by {a.organizer}</span>}
					</span>
					<span className="text-ink-muted text-[0.85rem] tabular-nums">{a.year}</span>
				</p>
				{a.description && (
					<p className="text-ink-soft mt-2 max-w-[62ch] text-[0.92rem] leading-relaxed">
						{a.description}
					</p>
				)}
			</div>
		</li>
	);
}
