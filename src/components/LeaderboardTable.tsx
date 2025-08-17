import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Crown } from "lucide-react";

type LeaderboardPeriod = "monthly";

interface LeaderboardPlayer {
	rank: number;
	username: string;
	wager: number;
	isFeatured?: boolean;
}

interface LeaderboardTableProps {
	period: LeaderboardPeriod;
	data: LeaderboardPlayer[] | undefined;
}

const PRIZES: Record<LeaderboardPeriod, Record<number, number>> = {
	monthly: { 1: 600, 2: 300, 3: 175, 4: 75, 5: 50, 6: 25, 7: 25 },
};

export function LeaderboardTable({ period, data }: LeaderboardTableProps) {
	if (!data || data.length === 0) {
		return (
			<div className='py-10 italic text-center text-white/60'>
				No leaderboard data available for {period}.
			</div>
		);
	}

	return (
		<div className='overflow-x-auto rounded-2xl border-4 border-[#3b428a] shadow-[0_0_12px_#3b428a] bg-[#0b0c1c]'>
			{/* Transparent Accent Background */}
			<div className='bg-[#1a1d33]/60 backdrop-blur-sm'>
				<Table className='min-w-full'>
					<TableHeader>
						<TableRow className='bg-[#3b428a]/30 hover:bg-[#3b428a]/40 border-b border-[#7d9fb9]/40'>
							<TableHead className='w-16 text-left text-[#7d9fb9] font-semibold tracking-wide py-3 pl-6'>
								Rank
							</TableHead>
							<TableHead className='py-3 pl-6 font-semibold tracking-wide text-left text-white'>
								Player
							</TableHead>
							<TableHead className='text-right text-[#7d9fb9] font-semibold tracking-wide py-3 pr-6'>
								Wager
							</TableHead>
							<TableHead className='text-right text-[#7d9fb9] font-semibold tracking-wide py-3 pr-6'>
								Prize
							</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{data.map((player) => {
							const prize = PRIZES[period]?.[player.rank] || 0;
							const isTop3 = player.rank <= 3;

							return (
								<TableRow
									key={player.username}
									className={`border-b border-[#3b428a]/40 hover:bg-[#7d9fb9]/10 cursor-default ${
										player.isFeatured ? "bg-[#3b428a]/20" : ""
									}`}
								>
									<TableCell className='py-3 pl-6 font-semibold text-[#7d9fb9] text-center'>
										{isTop3 ? (
											<Crown
												className={`inline-block h-5 w-5 ${
													player.rank === 1
														? "text-[#7d9fb9]"
														: player.rank === 2
														? "text-[#a8bed1]"
														: "text-[#ffffff]/80"
												}`}
												aria-label={`Rank ${player.rank}`}
											/>
										) : (
											<span>{player.rank}</span>
										)}
									</TableCell>

									<TableCell className='py-3 pl-6 font-medium text-white whitespace-nowrap'>
										{player.username}
										{player.isFeatured && (
											<Badge
												variant='outline'
												className='text-[#7d9fb9] border-[#7d9fb9] ml-2 select-none'
											>
												Streamer
											</Badge>
										)}
									</TableCell>

									<TableCell className='py-3 pr-6 text-right text-[#7d9fb9] font-mono font-semibold whitespace-nowrap'>
										${player.wager.toLocaleString()}
									</TableCell>

									<TableCell
										className={`py-3 pr-6 text-right font-semibold whitespace-nowrap ${
											prize > 0 ? "text-[#7d9fb9]" : "text-white/50 italic"
										}`}
									>
										{prize > 0 ? `$${prize}` : "-"}
									</TableCell>
								</TableRow>
							);
						})}
					</TableBody>
				</Table>
			</div>
		</div>
	);
}
