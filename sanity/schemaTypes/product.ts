
import { getPublishedId } from "sanity";

const product = {
  name: "product",
  title: "Product",
  type: "document",

  fields: [
    {
      name: "name",
      title: "Product Name",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "name",
        slugify: async (
          input: string,
          _schemaType: any,
          context: any
        ) => {
          const client = context.getClient({
            apiVersion: "2026-11-10",
          });

          const base =
            input
              .toLowerCase()
              .trim()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, "")
              .slice(0, 96) || "product";

          const publishedId = context.document?._id
            ? getPublishedId(context.document._id)
            : null;

          const isTaken = async (slug: string) => {
            if (publishedId) {
              return client.fetch(
                `count(*[
                  _type == "product" &&
                  slug.current == $slug &&
                  !sanity::versionOf($published)
                ]) > 0`,
                { slug, published: publishedId }
              );
            }

            return client.fetch(
              `count(*[
                _type == "product" &&
                slug.current == $slug
              ]) > 0`,
              { slug }
            );
          };

          let candidate = base;
          let suffix = 2;

          while (await isTaken(candidate)) {
            const ending = `-${suffix}`;
            candidate =
              base.slice(0, 96 - ending.length) + ending;
            suffix++;
          }

          return candidate;
        },
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "category",
      title: "Category",
      type: "string",
      description: "Choose a category managed in the Zeva admin dashboard.",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "price",
      title: "Price (₦)",
      type: "number",
      validation: (Rule: any) => Rule.required().min(0),
    },
    {
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
    },
    {
      name: "image",
      title: "Product Image",
      type: "image",
      options: { hotspot: true },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "images",
      title: "Additional Images",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
        },
      ],
    },
    {
      name: "stock",
      title: "Available Quantity",
      type: "number",
      description: "Total number of pieces available for this product.",
      initialValue: 0,
      validation: (Rule: any) =>
        Rule.required().integer().min(0),
    },
    {
      name: "inStock",
      title: "In Stock",
      type: "boolean",
      initialValue: true,
    },
    {
      name: "featured",
      title: "Featured Product",
      type: "boolean",
      initialValue: false,
    },
  ],
};

export default product;
