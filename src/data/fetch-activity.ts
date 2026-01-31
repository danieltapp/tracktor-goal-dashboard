import { supabase } from "./supabase-client";

export type ActivityResponse =
  | {
      activity_type: string;
      service: string;
      count: number;
      goal: number;
    }[]
  | null;

export const fetchActivity = async (year?: number) => {
  const targetYear = year ?? new Date().getFullYear();
  const { error, data } = await supabase
    .from("tracktor_counts")
    .select("activity_type, service, count, goal")
    .eq("year", targetYear);
  if (error) {
    throw new Error(error.details || "Failed to fetch activity data");
  }

  return data;
};
