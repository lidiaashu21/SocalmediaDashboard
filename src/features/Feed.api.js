export const fetchPost = async (page = 1) => {
  await new Promise((res) => setTimeout(res, 1000));
  return Array.from({ length: 10 }).map((_, i) => ({
    id: page * 10 + i,
    content: `post #${page * 10 + i}`,
    likes: Math.floor(Math.random() * 100),
    comments: [],
  }));
};
