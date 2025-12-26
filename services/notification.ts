import axios from "axios";
import { Notification, NotificationData } from "../types/notification";

export function createNotification(notifactionData: NotificationData) {
	axios
		.post(`/api/notifications`, notifactionData, {
			timeout: 7000,
		})
		.catch((error) => {
			console.log("Error creating notification", error);
		});
}

export async function getNotifications(): Promise<Notification[]> {
	try {
		const response = await axios.get("/api/notifications");
		return response.data.notifications;
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				error.response?.data?.error || "Failed to fetch notifications"
			);
		} else {
			throw error;
		}
	}
}
