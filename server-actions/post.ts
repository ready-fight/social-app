import prisma from "../lib/prisma";

export async function getPostByID(postId: string) {
	try {
		const post = await prisma.post.findUnique({
			where: {
				id: postId,
			},
			include: {
				author: true,
			},
		});

		return post;
	} catch (error) {
		console.error("Get post error:", error);
		return null;
	}
}
