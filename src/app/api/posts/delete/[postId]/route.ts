import { NextResponse } from "next/server";
import { auth } from "../../../../../../auth";
import prisma from "../../../../../../lib/prisma";
import { deleteFromCloudinary } from "../../../../../../services/cloudinary";

export async function DELETE(
	_req: Request,
	{ params }: { params: Promise<{ postId: string }> }
) {
	try {
		const session = await auth();
		if (!session?.user?.id) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		const { postId } = await params;

		if (!postId || typeof postId !== "string") {
			return NextResponse.json(
				{ error: "Valid post ID is required" },
				{ status: 400 }
			);
		}

		const post = await prisma.post.findUnique({
			where: {
				id: postId,
				authorId: session.user.id,
			},
		});

		if (!post) {
			return NextResponse.json(
				{ error: "Post not found or doesn't belong to this user." },
				{ status: 404 }
			);
		}

		await prisma.post.delete({ where: { id: postId } });

		if (post.imagePublicId) {
			await deleteFromCloudinary(post.imagePublicId);
		}

		return NextResponse.json({ message: "Post deleted successfully" });
		
	} catch (error) {
		console.error("Error deleting post", error);
		return NextResponse.json(
			{ error: " Failed to delete post" },
			{ status: 500 }
		);
	}
}
