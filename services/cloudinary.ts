import cloudinary from "../lib/cloudinary";

export type CloudinaryUploadResult = {
	secure_url: string;
	public_id: string;
};

export async function uploadToCloudinary(
	file: File
): Promise<CloudinaryUploadResult> {
	const bytes = await file.arrayBuffer();
	const buffer = Buffer.from(bytes);
	const base64 = buffer.toString("base64");
	const dataURL = `data:${file.type};base64,${base64}`;

	try {
		const result = await cloudinary.uploader.upload(dataURL, {
			folder: "social-app",
			transformation: [{ format: "webp" }],
		});

		return {
			secure_url: result.secure_url,
			public_id: result.public_id,
		};
	} catch (error) {
		console.error("Cloudinary upload error:", error);
		throw new Error("Failed to upload image");
	}
}

export async function deleteFromCloudinary(imagePublicId: string) {
	try {
		await cloudinary.uploader.destroy(imagePublicId);
	} catch (error) {
		console.error("Cloudinary delete error:", error);
	}
}
