import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getNotifications } from "../services/notification";

export function useGetNotifications() {
	return useQuery({
		queryFn: getNotifications,
		queryKey: ["notifications"],
		staleTime: 30 * 60 * 1000,
	});
}
