import { useMemo } from "react";
import {
  RadialBarChart,
  RadialBar,
  Legend,
  ResponsiveContainer,
  PolarAngleAxis,
} from "recharts";
import { useGetGoalProgress } from "../hooks";

const activityColors: Record<string, string> = {
  runs: "#8884d8",
  movies: "#83a6ed",
  books: "#82ca9d",
  commits: "#ffc658",
};

export default function RadialProgress() {
  const { activities } = useGetGoalProgress();

  const chartData = useMemo(() => {
    if (!activities) return undefined;

    return activities.map((activity) => ({
      uv: activity.progressPercent,
      pv: activity.goal,
      fill: activityColors[activity.activityType] || "#ccc",
      name: activity.activityType,
    }));
  }, [activities]);

  return (
    <div className="flex justify-center w-90 h-90">
      <ResponsiveContainer>
        <RadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="20%"
          outerRadius="90%"
          barSize={15}
          data={chartData}
          startAngle={90}
          endAngle={-270}
        >
          <PolarAngleAxis
            type="number"
            domain={[0, 100]}
            dataKey="uv"
            tick={false}
          />

          <RadialBar dataKey="uv" background fill="#364152" />
          <Legend
            iconSize={10}
            layout="horizontal"
            verticalAlign="bottom"
            wrapperStyle={{ marginTop: 20 }}
          />
        </RadialBarChart>
      </ResponsiveContainer>
    </div>
  );
}
