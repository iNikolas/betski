import { LeaderboardPosition } from "@/entities/leaderboard";

export interface LeaderRecordProps
  extends React.HTMLAttributes<HTMLDivElement> {
  data?: LeaderboardPosition;
}
