export type User = {
	id: string;
	name: string;
	email: string;
	image: string | null;
	createdAt: string;
	bio: string | null;
	username: string;
	_count: {
		posts: number;
	}
};
