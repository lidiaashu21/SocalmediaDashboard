import useInfiniteFeed from "../hooks/useInfiniteFeed";
import PostCard from "./PostCard";
import Skeleton from "../Components/Skeleton";
export default function FeedPage() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useInfiniteFeed();
  if (isLoading)
    return (
      <>
        <Skeleton />
        <Skeleton />
      </>
    );
  return (
    <div>
      {data.pages.map((page, i) => (
        <div key={i}>
          {page.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ))}

      {hasNextPage && (
        <button onClick={() => fetchNextPage()}>
          {isFetchingNextPage ? "Loading ..." : "Load More"}
        </button>
      )}
    </div>
  );
}
