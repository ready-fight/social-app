import Link from "next/link";
import { Notification as NotificationType } from "../../../types/notification";
import Image from "next/image";
import moment from "moment";

export default function Notification({
	notification,
}: {
	notification: NotificationType;
}) {
	return (
		<div className="flex items-center justify-between p-4 bg-dark-2 hover:bg-dark-3 rounded-xl transition my-3">
			<div className="flex items-center gap-3">
				<Link
					href={`users/${notification.sender.username}`}
					className="w-10 h-10 rounded-full overflow-hidden relative"
				>
					<Image
						src={notification.sender.image || "/images/avatar.png"}
						alt="profile-pic"
						fill
						className="object-cover"
					/>
				</Link>

				<div>
					<p
						className={`text-gray-200 text-sm ${
							notification.isRead ? "" : "font-bold"
						}`}
					>
						<span>{notification.message}</span>
					</p>
					{notification.post?.text && (
						<Link
							href={`/post/${notification.post.id}`}
							className={`text-gray-400 text-sm hover:underline ${
								notification.isRead ? "" : "font-bold"
							}`}
						>
							{notification.post.text}
						</Link>
					)}
					<p className="text-xs text-gray-500 mt-1">
						{moment(notification.createdAt).fromNow()}
					</p>
				</div>
			</div>

			{notification.post?.image && (
				<Link
					href={`/post/${notification.post.id}`}
					className="w-10 h-10 rounded-lg bg-dark-4 overflow-hidde relative"
				>
					<Image
						src={notification.post.image}
						alt="post-pic"
						fill
						className="object-cover"
					/>
				</Link>
			)}
		</div>
	);
}
