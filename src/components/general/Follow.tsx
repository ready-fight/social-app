import { useFollowUser } from "../../../custom-hooks/useFollow";
import Image from "next/image";
import Link from "next/link";
import { User } from "../../../types/user";

export default function Follow({
	authUserId,
	user,
}: {
	authUserId: string;
	user: User;
}) {
	const { mutate: followUserMutation, isPending } = useFollowUser();

	const handleFollow = (userId: string, username: string) => {
		if (!authUserId) return;
		followUserMutation({ userId, username, authUserId });
	};

	return (
		<div
			key={user.id}
			className="bg-dark-3 p-4 rounded-2xl flex gap-2 items-center my-3 cursor-pointer hover:bg-dark-2 transition"
		>
			<Link href={`/users/${user.username}`}>
				<div className="relative w-14 h-14">
					<Image
						fill
						src={user.image || "/images/avatar.png"}
						alt="profile-pic"
						className="rounded-full object-cover"
					/>
				</div>
			</Link>
			<div>
				<Link href={`/users/${user.username}`}>
					<p className="text-gray-200">{user.name}</p>
					<p className="text-gray-400">@{user.username}</p>
				</Link>
				<button
					disabled={isPending}
					onClick={() => handleFollow(user.id, user.username)}
					className="text-white cursor-pointer bg-primary hover:bg-primary/80 disabled:bg-primary/40 mt-2 ml-2 px-4 py-2 text-sm rounded-full"
				>
					{isPending ? "Following..." : "Follow"}
				</button>
			</div>
		</div>
	);
}
