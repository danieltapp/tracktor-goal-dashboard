import { useEffect, useState } from "react";
import { useGetGoalProgress } from "../hooks";
import RadialProgress from "./radial-progress";
import TracktorProgress from "./tracktor-progress";
import NumberFlow from "@number-flow/react";

export const Progress: React.FC = () => {
  const [displayedProgress, setDisplayedProgress] = useState(0);
  const { isLoading, error, overallProgress, daysLeftInYear, currentYear } =
    useGetGoalProgress();

  useEffect(() => {
    const timer = setTimeout(() => {
      setDisplayedProgress(overallProgress);
    }, 250);
    return () => clearTimeout(timer);
  }, [overallProgress]);

  if (isLoading) return <></>;
  if (error instanceof Error) return <p>Error: {error.message}</p>;

  return (
    <div className="py-4">
      <div>
        <p className="text-center text-large">
          <span className="mr-2">
            <span aria-hidden="true">&#x23F3;</span>
            <span className="sr-only">Time remaining</span>
          </span>
          With <strong>{daysLeftInYear}</strong> days left in the year, I've hit{" "}
          <NumberFlow
            className="font-bold font-mono"
            value={displayedProgress}
          />
          % of my goals for {currentYear}.
          <span className="ml-2">
            <span aria-hidden="true">&#x23F3;</span>
            <span className="sr-only">Time remaining</span>
          </span>
        </p>
      </div>
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 p-2">
        <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] flex justify-center items-center">
          <RadialProgress />
        </div>
        <div className="w-[300px] md:w-[400px]">
          <TracktorProgress />
        </div>
      </div>
    </div>
  );
};

export default Progress;
