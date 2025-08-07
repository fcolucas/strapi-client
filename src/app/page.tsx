import { graphql } from "@/gql";
import { HomeQuery } from "@/gql/graphql";
import client from "@/lib/apollo-client";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const HOME = graphql(/* GraphQL */ `
  query Home {
    home {
      hero_title
      hero_subtitle
      hero_image {
        url
      }
      featured_products {
        documentId
        title
        slug
        product_category {
          name
        }
        images {
          alternativeText
          url
        }
      }
      featured_posts {
        title
        slug
        documentId
        cover_image {
          url
        }
      }
      seo {
        metaDescription
        metaTitle
      }
    }
  }
`);

export default async function HomePage() {
  const { data } = await client.query<HomeQuery>({
    query: HOME,
    fetchPolicy: "no-cache",
  });

  const home = data.home;

  return (
    <main className="mb-14">
      <div className="relative h-[60vh] w-full flex items-center justify-center text-white text-center">
        <Image
          src={
            `${process.env.NEXT_PUBLIC_API_URL}${home?.hero_image?.url}` || ""
          }
          alt={home?.hero_title || ""}
          fill
          className="z-0 object-cover"
        />
        <div className="z-10 bg-black/60 p-4 rounded-md">
          <h1 className="text-4xl font-bold">{home?.hero_title}</h1>
          <p className="text-lg mt-2">{home?.hero_subtitle}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto space-y-16">
        <section>
          <h2 className="text-2xl font-bold mb-4">Produtos em Destaque</h2>
          <div className="flex gap-4 overflow-x-auto">
            {home?.featured_products.map((product) => (
              <Link
                href={`/products/${product?.slug}`}
                key={product?.documentId}
              >
                <div
                  key={product?.documentId}
                  className="group min-w-[200px] bg-white shadow rounded-md border border-gray-200"
                >
                  <Image
                    src={
                      `${process.env.NEXT_PUBLIC_API_URL}${product?.images[0]?.url}` ||
                      ""
                    }
                    alt={
                      product?.images[0]?.alternativeText ||
                      product?.title ||
                      ""
                    }
                    width={200}
                    height={200}
                    className="object-cover aspect-square transition-transform group-hover:scale-105"
                  />
                  <div className="p-3">
                    <h3 className="font-semibold">{product?.title}</h3>
                    <p className="text-sm text-gray-500">
                      {product?.product_category?.name}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Últimos posts</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {home?.featured_posts.map((post) => (
              <Link
                href={`/posts/${post?.slug}`}
                key={post?.documentId}
                className="group shadow rounded-md border border-gray-200"
              >
                <div className="relative w-full h-56 rounded-md overflow-hidden">
                  <Image
                    src={
                      `${process.env.NEXT_PUBLIC_API_URL}${post?.cover_image[0]?.url}` ||
                      ""
                    }
                    alt={post?.title || ""}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <h3 className="text-lg font-semibold mt-2">{post?.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await client.query({ query: HOME, fetchPolicy: "no-cache" });

  return {
    title: data.home?.seo?.metaTitle || "Página Inicial",
    description: data.home?.seo?.metaDescription || "Descrição padrão",
  };
}
