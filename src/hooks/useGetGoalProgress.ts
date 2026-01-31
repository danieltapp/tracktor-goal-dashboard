import { useMemo } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { type ActivityResponse, fetchActivity } from "../data/fetch-activity";

export interface GoalProgress {
  activityType: string;
  service: string;
  current: number;
  goal: number;
  progressPercent: number;
}

export interface UseGetGoalProgressOptions {
  year?: number;
}

export interface UseGetGoalProgressReturn {
  isLoading: boolean;
  error: Error | null;
  activities: GoalProgress[] | null;
  overallProgress: number;
  daysLeftInYear: number;
  currentYear: number;
  rawActivities: ActivityResponse;
}

export const useGetGoalProgress = (
  options: UseGetGoalProgressOptions = {}
): UseGetGoalProgressReturn => {
  const currentYear = options.year ?? new Date().getFullYear();

  const { isLoading, error, data: rawActivities } = useQuery({
    queryKey: ["activity", currentYear],
    queryFn: () => fetchActivity(currentYear),
    staleTime: 1000 * 60 * 60,
    placeholderData: keepPreviousData,
  });

  const activities = useMemo(() => {
    if (!rawActivities) return null;

    return rawActivities
      .filter((activity) => activity.activity_type !== "repositories")
      .map((activity) => ({
        activityType: activity.activity_type,
        service: activity.service,
        current: activity.count,
        goal: activity.goal,
        progressPercent: (activity.count / activity.goal) * 100,
      }));
  }, [rawActivities]);

  const overallProgress = useMemo(() => {
    if (!activities) return 0;

    const totalCurrent = activities.reduce((sum, a) => sum + a.current, 0);
    const totalGoal = activities.reduce((sum, a) => sum + a.goal, 0);

    return totalGoal > 0
      ? Number(((totalCurrent / totalGoal) * 100).toFixed(2))
      : 0;
  }, [activities]);

  const daysLeftInYear = useMemo(() => {
    const today = new Date();
    const endOfYear = new Date(currentYear, 11, 31);
    return Math.ceil(
      (endOfYear.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );
  }, [currentYear]);

  return {
    isLoading,
    error: error as Error | null,
    activities,
    overallProgress,
    daysLeftInYear,
    currentYear,
    rawActivities: rawActivities ?? null,
  };
};

export default useGetGoalProgress;
