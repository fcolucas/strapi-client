import { graphql } from "@/gql";
import client from "@/lib/apollo-client";
import Image from "next/image";
import Link from "next/link";

const GET_PRODUCTS = graphql(/* GraphQL */ `
  query Products {
    products {
      slug
      title
      description
      documentId
      price
      product_category {
        name
      }
      images {
        documentId
        url
        alternativeText
      }
    }
  }
`);

export default async function ProductsPage() {
  const { data } = await client.query({ query: GET_PRODUCTS });

  const products = data.products;

  return (
    <main className="p-4 space-y-3 max-w-7xl mx-auto">
      <h1 className="text-xl font-semibold">Produtos</h1>
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        {products.map((product) => (
          <Link href={`/products/${product?.slug}`} key={product?.documentId}>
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
                  product?.images[0]?.alternativeText || product?.title || ""
                }
                width={200}
                height={200}
                className="object-cover aspect-square"
              />
              <div className="p-3">
                <h3 className="font-semibold">{product?.title}</h3>
                <p className="text-sm text-gray-500">
                  {product?.product_category?.name}
                </p>
                <span>
                  {Intl.NumberFormat("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  }).format(product?.price || 0)}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
