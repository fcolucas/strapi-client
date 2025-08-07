/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  query Home {\n    home {\n      hero_title\n      hero_subtitle\n      hero_image {\n        url\n      }\n      featured_products {\n        documentId\n        title\n        slug\n        product_category {\n          name\n        }\n        images {\n          alternativeText\n          url\n        }\n      }\n      featured_posts {\n        title\n        slug\n        documentId\n        cover_image {\n          url\n        }\n      }\n      seo {\n        metaDescription\n        metaTitle\n      }\n    }\n  }\n": typeof types.HomeDocument,
    "\n  query GetPosts {\n    posts {\n      content\n      documentId\n      slug\n      title\n      cover_image {\n        url\n        alternativeText\n      }\n    }\n  }\n": typeof types.GetPostsDocument,
    "\n  query Products {\n    products {\n      slug\n      title\n      description\n      documentId\n      price\n      product_category {\n        name\n      }\n      images {\n        documentId\n        url\n        alternativeText\n      }\n    }\n  }\n": typeof types.ProductsDocument,
};
const documents: Documents = {
    "\n  query Home {\n    home {\n      hero_title\n      hero_subtitle\n      hero_image {\n        url\n      }\n      featured_products {\n        documentId\n        title\n        slug\n        product_category {\n          name\n        }\n        images {\n          alternativeText\n          url\n        }\n      }\n      featured_posts {\n        title\n        slug\n        documentId\n        cover_image {\n          url\n        }\n      }\n      seo {\n        metaDescription\n        metaTitle\n      }\n    }\n  }\n": types.HomeDocument,
    "\n  query GetPosts {\n    posts {\n      content\n      documentId\n      slug\n      title\n      cover_image {\n        url\n        alternativeText\n      }\n    }\n  }\n": types.GetPostsDocument,
    "\n  query Products {\n    products {\n      slug\n      title\n      description\n      documentId\n      price\n      product_category {\n        name\n      }\n      images {\n        documentId\n        url\n        alternativeText\n      }\n    }\n  }\n": types.ProductsDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Home {\n    home {\n      hero_title\n      hero_subtitle\n      hero_image {\n        url\n      }\n      featured_products {\n        documentId\n        title\n        slug\n        product_category {\n          name\n        }\n        images {\n          alternativeText\n          url\n        }\n      }\n      featured_posts {\n        title\n        slug\n        documentId\n        cover_image {\n          url\n        }\n      }\n      seo {\n        metaDescription\n        metaTitle\n      }\n    }\n  }\n"): (typeof documents)["\n  query Home {\n    home {\n      hero_title\n      hero_subtitle\n      hero_image {\n        url\n      }\n      featured_products {\n        documentId\n        title\n        slug\n        product_category {\n          name\n        }\n        images {\n          alternativeText\n          url\n        }\n      }\n      featured_posts {\n        title\n        slug\n        documentId\n        cover_image {\n          url\n        }\n      }\n      seo {\n        metaDescription\n        metaTitle\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetPosts {\n    posts {\n      content\n      documentId\n      slug\n      title\n      cover_image {\n        url\n        alternativeText\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetPosts {\n    posts {\n      content\n      documentId\n      slug\n      title\n      cover_image {\n        url\n        alternativeText\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Products {\n    products {\n      slug\n      title\n      description\n      documentId\n      price\n      product_category {\n        name\n      }\n      images {\n        documentId\n        url\n        alternativeText\n      }\n    }\n  }\n"): (typeof documents)["\n  query Products {\n    products {\n      slug\n      title\n      description\n      documentId\n      price\n      product_category {\n        name\n      }\n      images {\n        documentId\n        url\n        alternativeText\n      }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;