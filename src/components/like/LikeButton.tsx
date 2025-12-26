import { useSession } from "next-auth/react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { PostStats } from "../../../types/post";

type LikeButtonProps = {
	postId: string;
	postStats: PostStats;
};

export default function LikeButton({ postId, postStats }: LikeButtonProps) {
	const session = useSession();
	const userId = session.data?.user?.id;
	const hasLiked = postStats.liked;

	return (
		<button
			onClick={() => {}}
			className={`cursor-pointer flex items-center gap-1 text-gray-300`}
		>
			<FaRegHeart size={20} />
			<span className="text-xs">0</span>
		</button>
	);
}
