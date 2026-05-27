// 필터된 데이터에서 실시간 재계산되는 통계 strip.

import { Grid, StatCard } from "@studio-baeks/studio-ui";
import type { Aggregates } from "../_data";

export const StatStrip = ({ a }: { a: Aggregates }) => (
  <Grid columns={{ mobile: 2, tablet: 4 }} columnGap="sm" rowGap="sm">
    <StatCard padding="sm" label="분반" value={a.count} />
    <StatCard padding="sm" label="수강 인원" value={a.enrolled.toLocaleString()} />
    <StatCard
      padding="sm"
      label="평균 충원율"
      value={`${a.fillRate}%`}
      trend={a.fillRate > 75 ? "up" : a.fillRate < 50 ? "down" : "flat"}
    />
    <StatCard padding="sm" label="평균 평점" value={a.avgRating.toFixed(2)} delta="／ 5.0" trend="flat" />
  </Grid>
);
