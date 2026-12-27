"use client";

import { Card, Carousel, Stat } from "@astrafoundry/design/ui";

export default function CarouselDemo() {
  const reports = [
    { month: "六月", delivered: 128, average: "2 分 15 秒" },
    { month: "七月", delivered: 185, average: "1 分 58 秒" },
    { month: "八月", delivered: 203, average: "1 分 42 秒" },
  ];
  return (
    <Carousel
      className="max-w-xs"
      labels={{
        region: "每月构建情况",
        previous: "上月",
        next: "下月",
        position: (position, total) => `${position} / ${total}`,
      }}
      slides={reports.map((report) => (
        <Card key={report.month}>
          <Stat
            label={report.month}
            value={`${report.delivered} 次构建`}
            detail={`平均耗时 ${report.average}`}
          />
        </Card>
      ))}
    />
  );
}
