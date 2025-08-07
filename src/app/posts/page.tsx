import { graphql } from "@/gql";
import { GetPostsQuery } from "@/gql/graphql";
import client from "@/lib/apollo-client";
import Image from "next/image";
import Link from "next/link";

const GET_POSTS = graphql(/* GraphQL */ `
  query GetPosts {
    posts {
      content
      documentId
      slug
      title
      cover_image {
        url
        alternativeText
      }
    }
  }
`);

export default async function PostsPage() {
  const { data } = await client.query<GetPostsQuery>({ query: GET_POSTS });

  const posts = data.posts;

  return (
    <div className="p-4 space-y-3">
      <h1 className="text-xl font-semibold">Posts</h1>
      <div className="grid grid-cols-2 gap-3">
        {posts.map((post) => (
          <Link
            key={post?.documentId}
            href={`/posts/${post?.slug}`}
            className="flex rounded overflow-hidden shadow hover:shadow-lg transition"
          >
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={
                  `${process.env.NEXT_PUBLIC_API_URL}${post?.cover_image[0]?.url}` ||
                  ""
                }
                alt={post?.cover_image[0]?.alternativeText || post?.title || ""}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h2 className="text-lg font-semibold">{post?.title}</h2>
              <p className="line-clamp-2">{post?.content}</p>
              <span></span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
