export interface Post {
	id: string;
	text: string | null;
	image: string | null;
	imagePublicId: string | null;
	createdAt: string;
	authorId: string;
	author: {
		id: string;
		name: string | null;
		username: string | null;
		image: string | null;
	};
}

export interface PostsResponse {
	posts: Post[];
	pagination: {
		currentPage: number;
		totalPags: number;
		totalCount: number;
		hasNextPage: boolean;
		hasPreviousPage: boolean;
		limit: number;
	};
}

export interface PostStats {
	commentsCount: number;
	likesCount: number;
	liked: boolean;
}
