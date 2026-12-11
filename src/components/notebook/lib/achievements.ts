import { hackathons } from '@/lib/data';

export const featuredAchievements = () =>
	hackathons.filter((h) => h.featured).sort((a, b) => Number(b.year) - Number(a.year));
