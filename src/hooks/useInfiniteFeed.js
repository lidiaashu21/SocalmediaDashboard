import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchPost } from "../features/Feed.api.js";
export default function useInfiniteFeed() {
  return useInfiniteQuery({
    queryKey: ["feed"],
    queryFn: ({ pageParam = 1 }) => fetchPost(pageParam),
    getNextPageParam: (_, pages) => pages.length + 1,
  });
}
