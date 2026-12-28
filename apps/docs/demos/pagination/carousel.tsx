"use client";

import { Card, Carousel, Stat } from "@astrafoundry/design/ui";

export default function CarouselDemo() {
  const reports = [
    { month: "June", delivered: 128, average: "2m 15s" },
    { month: "July", delivered: 185, average: "1m 58s" },
    { month: "August", delivered: 203, average: "1m 42s" },
  ];
  return (
    <Carousel
      className="max-w-xs"
      labels={{
        region: "Builds by month",
        previous: "Previous month",
        next: "Next month",
        position: (position, total) => `${position} of ${total}`,
      }}
      slides={reports.map((report) => (
        <Card key={report.month}>
          <Stat
            label={report.month}
            value={`${report.delivered} builds`}
            detail={`Average time ${report.average}`}
          />
        </Card>
      ))}
    />
  );
}
