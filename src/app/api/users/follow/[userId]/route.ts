import { NextResponse } from "next/server";
import { auth } from "../../../../../../auth";
import prisma from "../../../../../../lib/prisma";

export async function POST(
	_req: Request,
	{ params }: { params: Promise<{ userId: string }> }
) {
	try {
		const session = await auth();

		if (!session?.user?.id) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		const { userId } = await params;

		if (!userId) {
			return NextResponse.json(
				{ error: "User ID is required" },
				{ status: 400 }
			);
		}

		const userToFollow = await prisma.user.findUnique({
			where: { id: userId },
		});

		if (!userToFollow) {
			return NextResponse.json({ error: "User not found" }, { status: 404 });
		}

		if (userId == session.user.id) {
			return NextResponse.json(
				{ error: "Cannot follow yourself" },
				{ status: 400 }
			);
		}

		// Create follow
		const follow = await prisma.follow.create({
			data: {
				followerId: session.user.id,
				followingId: userId,
			},
			select: {
				following: true,
			},
		});

		return NextResponse.json({
			success: true,
			message: `Sucessfully followed ${follow.following.username}`,
		});
	} catch (error) {
		console.error("Error following user:", error);

		return NextResponse.json(
			{ error: "Failed to follow user" },
			{ status: 500 }
		);
	}
}
