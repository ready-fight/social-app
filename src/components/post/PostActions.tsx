"use client";

import { useDeletePost, usePostStats } from "../../../custom-hooks/usePost";
import { FaRegCommentDots, FaRegTrashAlt } from "react-icons/fa";
import LikeButton from "../like/LikeButton";
import { toast } from "react-toastify";
import PostActionsSkeleton from "../skeletons/PostActionsSkeleton";

type PostActionProps = {
	userId: string;
	creatorId: string;
	postId: string;
	postViewPage: boolean;
};

export default function PostActions({
	userId,
	creatorId,
	postId,
	postViewPage,
}: PostActionProps) {
	const { mutate: DeletePostMutation } = useDeletePost();
	const { data, isLoading } = usePostStats(postId);

	const handleDeletePost = (postId: string) => {
		if (!confirm("Are you sure you want to delete this post?")) {
			return;
		}

		DeletePostMutation({ postId, postViewPage, toast });
	};

	if (isLoading) return <PostActionsSkeleton />;

	if (data) {
		return (
			<div className="mt-4 mx-1 flex gap-6">
				<LikeButton postId={postId} postStats={data} />
				<button className="text-gray-300 cursor-pointer flex items-center gap-1">
					<FaRegCommentDots size={20} />
					<span className="text-xs">{data.commentsCount}</span>
				</button>
				{userId === creatorId && (
					<button
						onClick={() => handleDeletePost(postId)}
						className="text-gray-300 cursor-pointer flex items-center gap-1"
					>
						<FaRegTrashAlt size={20} />
					</button>
				)}
			</div>
		);
	}
}
