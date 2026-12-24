"use client";

import { Pagination } from "@astrafoundry/design/ui";

export default function PaginationBasicZh() {
  return (
    <Pagination
      page={6}
      pageCount={20}
      href={(page) => `#page-${page}`}
      labels={{
        nav: "分页",
        previous: "上一页",
        next: "下一页",
        page: (page) => `第 ${page} 页`,
      }}
    />
  );
}
