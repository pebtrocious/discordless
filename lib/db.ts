import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import type { AlternativeLean } from '@/models/Alternative';

// Only used while building: every page is prerendered to static HTML.
const db = new DatabaseSync(
	path.join(process.cwd(), 'data', 'discordless.sqlite'),
	{ readOnly: true },
);

const orderBy = {
	users: "json_extract(data, '$.users.amount') DESC",
	rating: "json_extract(data, '$.users.rating') DESC",
	recommend: 'recommend DESC',
};

function toAlternative(row: Record<string, unknown>): AlternativeLean {
	return {
		_id: row.id as string,
		name: row.name as string,
		description: row.description as string,
		image: row.image as string,
		website: row.website as string,
		recommend: row.recommend as number,
		createdAt: row.created_at as string,
		updatedAt: row.updated_at as string,
		data: JSON.parse(row.data as string),
	};
}

export function getAlternatives(): AlternativeLean[] {
	return db
		.prepare('SELECT * FROM alternatives ORDER BY name')
		.all()
		.map(toAlternative);
}

export function getTopAlternatives(
	by: keyof typeof orderBy,
	limit = 3,
): AlternativeLean[] {
	return db
		.prepare(`SELECT * FROM alternatives ORDER BY ${orderBy[by]}, name LIMIT ?`)
		.all(limit)
		.map(toAlternative);
}
