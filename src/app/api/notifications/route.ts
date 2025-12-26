import { NextResponse } from "next/server";
import { auth } from "../../../../auth";
import prisma from "../../../../lib/prisma";
import { pusherServer } from "../../../../lib/pusher";

export async function POST(req: Request) {
	try {
		const session = await auth();

		if (!session?.user?.id) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		const { type, receiverId, senderId, postId } = await req.json();

		if (!senderId || !receiverId || !type) {
			return NextResponse.json(
				{ error: "Type, receiverId, and senderId are required" },
				{ status: 400 }
			);
		}

		if (!["like", "comment", "follow"].includes(type)) {
			return NextResponse.json(
				{ error: "Invalid notification type" },
				{ status: 400 }
			);
		}

		//verify if the reciver exists
		const receiver = await prisma.user.findUnique({
			where: { id: receiverId },
		});

		if (!receiver) {
			return NextResponse.json(
				{ error: "Notification receiver not found" },
				{ status: 404 }
			);
		}

		const sender = await prisma.user.findUnique({ where: { id: senderId } });

		if (!sender) {
			return NextResponse.json(
				{ error: "Notification sender not found" },
				{ status: 404 }
			);
		}

		if (postId) {
			const post = await prisma.post.findUnique({
				where: { id: postId },
				select: { id: true },
			});

			if (!post) {
				return NextResponse.json({ error: "Post not found" }, { status: 404 });
			}
		}

		let message = "";

		switch (type) {
			case "like":
				message = `${sender.name} liked your post`;
				break;
			case "comment":
				message = `${sender.name} commented on your post`;
				break;
			case "follow":
				message = `${sender.name} started following you`;
				break;
		}

		await prisma.notification.create({
			data: {
				type,
				message,
				receiverId,
				senderId,
				postId: postId || null,
			},
		});

		const unreadCount = await prisma.notification.count({
			where: { receiverId, isRead: false },
		});

		await pusherServer.trigger(
			`user-${receiverId}`,
			"notification-count-update",
			{ unreadCount, type: "new-notification" }
		);

		return NextResponse.json({ success: true }, { status: 201 });
	} catch (error) {
		console.error("Create notification error:", error);

		return NextResponse.json(
			{ error: "Failed to create notification" },
			{ status: 500 }
		);
	}
}

export async function GET() {
	try {
		const session = await auth();

		if (!session?.user?.id) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		const notifications = await prisma.notification.findMany({
			where: { receiverId: session.user.id },
			include: {
				sender: {
					select: {
						id: true,
						image: true,
						username: true,
					},
				},
				post: {
					select: {
						id: true,
						text: true,
						image: true,
					},
				},
			},
			orderBy: {
				createdAt: "desc",
			},
			take: 10,
		});

		return NextResponse.json({ notifications }, { status: 200 });
	} catch (error) {
		console.error("Get notifications error:", error);
		return NextResponse.json(
			{ error: "Internal server error" },
			{ status: 500 }
		);
	}
}
