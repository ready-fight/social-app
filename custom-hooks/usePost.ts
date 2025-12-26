import {
	MutationFunctionContext,
	useInfiniteQuery,
	useMutation,
	useQuery,
	useQueryClient,
} from "@tanstack/react-query";
import { createPost, deletePost, getPostStats, getPosts } from "../services/post";
import { useRouter } from "next/navigation";

export function useCreatePost() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (data: FormData) => createPost(data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["posts", "infinite"] });
		},
	});
}

export function useInfinitePosts() {
	return useInfiniteQuery({
		queryKey: ["posts", "infinite"],
		queryFn: getPosts,
		initialPageParam: 1,
		getNextPageParam: (lastPage) => {
			return lastPage.pagination.hasNextPage
				? lastPage.pagination.currentPage + 1
				: undefined;
		},
		staleTime: 5 * 60 * 1000,
		refetchOnWindowFocus: false,
		refetchOnReconnect: true,
		refetchInterval: false,
		retry: 1,
	});
}

export function useDeletePost() {
	const router = useRouter();
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ postId }) => deletePost(postId),
		onMutate: async ({ postId, postViewPage, toast }: any) => {
			await queryClient.cancelQueries({ queryKey: ["posts", "infinite"] });

			const previousPosts = queryClient.getQueryData<any[]>([
				"posts",
				"infinite",
			]);

			queryClient.setQueryData(["posts", "infinite"], (old: any) => {
				if (!old) old;

				return {
					...old,
					pages: old.pages.map((page: any) => ({
						...page,
						posts: page.posts.filter((post: any) => post.id !== postId),
					})),
				};
			});

			if (postViewPage) {
				router.replace("/home");
			}

			toast("Post deleted successfully", {
				style: {
					background: "5D5FEF",
					color: "white",
				},
			});

			return { previousPosts };
		},
		onSettled: (data) => {
			queryClient.invalidateQueries({ queryKey: ["posts", "infinite"] });
		},
	});
}

export function usePostStats(postId: string) {
	return useQuery({
		queryFn: () => getPostStats(postId),
		queryKey: ["postStats", postId],
		enabled: !!postId,
	});
}
