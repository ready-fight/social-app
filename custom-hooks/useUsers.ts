import { useQuery } from "@tanstack/react-query";
import { getSuggestedUsers } from "../services/users";

export function useFollowSuggestions() {
	return useQuery({
		queryFn: getSuggestedUsers,
		queryKey: ["followSuggestions"],
		refetchOnWindowFocus: false,
		staleTime: 2 * 60 * 1000,
	});
}
