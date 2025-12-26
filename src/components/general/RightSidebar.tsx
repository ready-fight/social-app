"use client";

import Image from "next/image";
import Link from "next/link";
import RightSidebarSkeleton from "../skeletons/RightSidebarSkeleton";
import { useFollowSuggestions } from "../../../custom-hooks/useUsers";
import { useFollowUser } from "../../../custom-hooks/useFollow";
import { useSession } from "next-auth/react";
import Follow from "./Follow";

export default function RightSidebar() {
	const session = useSession();
	const authUserId = session.data?.user?.id;

	const { data, error, isError, isLoading } = useFollowSuggestions();
	const users = data?.users ?? [];

	console.log(users);

	if (isLoading) return <RightSidebarSkeleton />;
	if (isError) return <p className="text-gray-300">{error.message}</p>;

	return (
		<aside className="min-h-screen fixed top-17 right-20 w-[300px] hidden xl:block">
			{users.length === 0 ? (
				<div className="bg-dark-3 mt-4 p-4 rounded-2xl text-center text-gray-400">
					<p>No user suggestions right now 👋</p>
					<p className="text-sm mt-1 text-gray-500">You’re all caught up!</p>
				</div>
			) : (
				<>
					{users.map((user, i) => {
						return <Follow key={user.id} authUserId={authUserId} user={user} />;
					})}
				</>
			)}
		</aside>
	);
}
