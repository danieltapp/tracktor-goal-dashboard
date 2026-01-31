import { motion } from "motion/react";
import { useGetGoalProgress, type GoalProgress } from "../hooks";

interface ProgressIndicatorProps {
  activities: GoalProgress[] | null;
}

enum ActivityEmoji {
  runs = "\u{1F3C3}\u{1F3FB}\u200D\u2642\uFE0F",
  movies = "\u{1F3AC}",
  books = "\u{1F4DA}",
  commits = "\u{1F4BB}",
}

const ProgressIndicator = ({ activities }: ProgressIndicatorProps) => {
  return (
    <div className="p-6 rounded-lg w-full max-w-md mx-auto">
      <div className="flex justify-center items-center mb-2">
        <span className="text-3xl" aria-hidden="true">
          &#x1F4C8;
        </span>
        <span className="sr-only">Progress charts</span>
      </div>
      {activities?.map((activity) => {
        const progress = Math.min(activity.progressPercent, 100);
        const displayName =
          activity.activityType === "commits"
            ? "code commits"
            : activity.activityType;

        return (
          <div key={activity.activityType} className="mb-4">
            <div className="text-gray-300 mb-2 flex justify-between">
              <span className="ml-2" aria-hidden="true">
                {ActivityEmoji[activity.activityType as keyof typeof ActivityEmoji]}
              </span>
              <span>{displayName}</span>
              <span>{`${activity.current} / ${activity.goal}`}</span>
            </div>

            <div
              className="relative w-full h-8 bg-gray-700 rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${displayName}: ${activity.current} of ${activity.goal} (${progress.toFixed(0)}%)`}
            >
              <motion.div
                className="absolute top-0 left-0 h-full bg-green-500 motion-reduce:transition-none"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 3, ease: "easeOut" }}
                style={{ willChange: "width" }}
              />

              <motion.div
                className="absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2 text-white font-bold motion-reduce:opacity-100"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                {progress.toFixed(2)}%
              </motion.div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const TracktorProgress: React.FC = () => {
  const { activities } = useGetGoalProgress();

  return <ProgressIndicator activities={activities} />;
};

export default TracktorProgress;
