import { createFromSource } from "fumadocs-core/search/server";
import { source } from "@/lib/source";

export const revalidate = false;

/**
 * Fumadocs 16 uses zbsearch whose default `multilingual` tokenizer handles
 * CJK and Latin queries properly and filters results per locale automatically.
 * Passing `localeMap` with `language: "english"` breaks Chinese search terms.
 */
export const { staticGET: GET } = createFromSource(source);
