import { loader } from "fumadocs-core/source";
import { metaSchema, pageSchema } from "fumadocs-core/source/schema";
import { applyMdxPreset } from "fumadocs-mdx/config";
import { defineDocs } from "fumadocs-mdx/macro";
import { i18n } from "./i18n";

const optionalString = pageSchema.shape.description;

const docsPageSchema = pageSchema.extend({
  ogTitle: optionalString,
  ogDescription: optionalString,
  ogImageAlt: optionalString,
});

const docs = defineDocs({
  dir: "content/docs",
  docs: {
    schema: docsPageSchema,
    mdxOptions: applyMdxPreset({
      rehypeCodeOptions: {
        themes: { light: "github-light", dark: "github-dark-default" },
        defaultColor: false,
      },
    }),
  },
  meta: { schema: metaSchema },
});

export const source = loader({
  i18n,
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
});
