import { NextResponse } from "next/server";
import { auth } from "../../../../../auth";
import prisma from "../../../../../lib/prisma";
import {
	CloudinaryUploadResult,
	deleteFromCloudinary,
	uploadToCloudinary,
} from "../../../../../services/cloudinary";

export async function GET() {
	try {
		const session = await auth();
		if (!session?.user?.id) {
			return NextResponse.json(
				{
					error: "Unauthorized",
				},
				{ status: 401 }
			);
		}

		const user = await prisma.user.findUnique({
			where: { id: session.user.id },
			select: {
				id: true,
				name: true,
				email: true,
				image: true,
				username: true,
				createdAt: true,
				bio: true,
				_count: {
					select: {
						posts: true,
					},
				},
			},
		});

		if (!user) {
			return NextResponse.json(
				{
					error: "User not found",
				},
				{ status: 404 }
			);
		}

		return NextResponse.json(user);
	} catch (error) {}
}

export async function PATCH(req: Request) {
	try {
		const session = await auth();

		if (!session?.user?.id) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		const formData = await req.formData();

		const name = formData.get("name") as string;
		const email = formData.get("email") as string;
		const bio = formData.get("bio") as string | null;
		const image = formData.get("image") as File | null;

		if (!name || !email) {
			return NextResponse.json(
				{
					error: "Name, email are required!",
				},
				{ status: 400 }
			);
		}

		const existingUser = await prisma.user.findUnique({
			where: { email },
		});

		if (existingUser && existingUser.id !== session.user.id) {
			return NextResponse.json(
				{ error: "Email already taken!" },
				{ status: 409 }
			);
		}

		let imageData: CloudinaryUploadResult | null = null;

		if (image && image.size > 0) {
			// handle the image upload
			if (image.size > 5 * 1024 * 1024) {
				return NextResponse.json(
					{ error: "Image must be less than 5MB" },
					{ status: 400 }
				);
			}
			const allowedTypes = [
				"image/jpg",
				"image/jpeg",
				"image/png",
				"image/webp",
			];

			if (!allowedTypes.includes(image.type)) {
				return NextResponse.json(
					{ error: "Only JPEG, PNG, WebP are allowed!" },
					{ status: 400 }
				);
			}

			try {
				imageData = await uploadToCloudinary(image);

				// delete old image
				if (existingUser?.imagePublicId) {
					try {
						await deleteFromCloudinary(existingUser.imagePublicId);
					} catch (error) {
						console.error("Failed to delete old image:", error);
					}
				}
			} catch (error) {
				console.error("Image upload error:", error);
				return NextResponse.json(
					{ error: "Failed to upload image!" },
					{ status: 500 }
				);
			}
		}

		await prisma.user.update({
			where: { id: session.user.id },
			data: {
				name,
				email,
				bio: bio || null,
				...(imageData && {
					image: imageData.secure_url,
					imagePublicId: imageData.public_id,
				}),
			},
		});

		return NextResponse.json(
			{
				success: true,
				message: "Profile Updated Successfully",
			},
			{ status: 200 }
		);
	} catch (error) {
		console.error(error);
		return NextResponse.json(
			{ error: "Internal server error" },
			{ status: 500 }
		);
	}
}
