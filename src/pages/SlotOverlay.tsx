import { useEffect, useState, useRef } from "react";

export default function SlotOverlay() {
	const [visibleCalls, setVisibleCalls] = useState<any[]>([]);
	const scrollRef = useRef<HTMLDivElement>(null);
	const scrollAnimationRef = useRef<number | null>(null);
	const scrollPos = useRef(0);

	useEffect(() => {
		const fetchOverlayCalls = async () => {
			try {
				const res = await fetch("http://localhost:3000/api/slot-calls", {
					headers: {
						Authorization:
							"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4YTIwMGM3MmIzNTUwNmY5MGMzOTUyYiIsInJvbGUiOiJhZG1pbiIsImtpY2tVc2VybmFtZSI6InJvb3QiLCJpYXQiOjE3NTU0NDc1MzgsImV4cCI6MTc1NjA1MjMzOH0._zAOVrdvr9-ciS4pmnbRJ2xaQX2QhSiGnJ81wZe8-Kg",
					},
				});

				if (!res.ok) throw new Error("Failed to fetch slot calls");

				const data = await res.json();

				const mappedCalls = data.map((call: any) => ({
					id: call._id,
					slotName: call.name,
					requester: call.user?.kickUsername || "Unknown",
					betAmount: call.betAmount ?? null,
					x250Hit: call.x250Hit ?? false,
					bonusCallName: call.bonusCall?.name ?? null,
				}));

				setVisibleCalls(mappedCalls);
			} catch (err) {
				console.error("Overlay fetch failed:", err);
			}
		};

		fetchOverlayCalls();
		const interval = setInterval(fetchOverlayCalls, 15000);
		return () => clearInterval(interval);
	}, []);

	// Smooth continuous scroll using requestAnimationFrame
	useEffect(() => {
		if (!scrollRef.current || visibleCalls.length <= 3) return;
		const container = scrollRef.current;
		const itemHeight = container.firstElementChild?.clientHeight || 80;
		const totalHeight = itemHeight * visibleCalls.length;

		const step = () => {
			scrollPos.current += 0.5; // smaller increment for smooth scroll
			if (scrollPos.current >= totalHeight) scrollPos.current = 0;
			container.scrollTop = scrollPos.current;
			scrollAnimationRef.current = requestAnimationFrame(step);
		};

		scrollAnimationRef.current = requestAnimationFrame(step);

		return () => {
			if (scrollAnimationRef.current)
				cancelAnimationFrame(scrollAnimationRef.current);
			scrollPos.current = 0;
			container.scrollTop = 0;
		};
	}, [visibleCalls]);

	const doubledCalls = [...visibleCalls, ...visibleCalls];

	return (
		<div
			className='fixed -translate-x-1/2 bottom-8 left-1/2 w-[30rem] pointer-events-none select-none'
			style={{ zIndex: 9999 }}
		>
			<div
				className='overflow-hidden rounded-3xl'
				style={{
					backgroundColor: "rgba(11,12,28,0.4)", // semi-transparent OBS-friendly
					border: "2px solid rgba(61,66,138,0.7)",
					backdropFilter: "blur(6px)",
				}}
			>
				{/* Header */}
				<div
					className='py-3 text-lg font-extrabold text-center rounded-t-3xl'
					style={{
						background: "linear-gradient(90deg, #3b428a, #7d9fb9)",
						color: "#ffffff",
						textShadow: "0 0 8px rgba(0,0,0,0.6)",
					}}
				>
					🎉 LIVE SLOT CALLS
				</div>

				{/* Scrolling Area */}
				<div
					ref={scrollRef}
					className='overflow-hidden'
					style={{ height: 260 }}
				>
					<div className='flex flex-col gap-2 p-2'>
						{doubledCalls.map((call, index) => (
							<div
								key={`${call.id}-${index}`}
								className='flex flex-col justify-center px-5 py-3 rounded-2xl'
								style={{
									backgroundColor: "rgba(59,66,138,0.3)", // semi-transparent card
									border: "1px solid rgba(125,159,185,0.5)",
									boxShadow: "0 0 10px rgba(125,159,185,0.5)",
									backdropFilter: "blur(4px)",
									transition: "transform 0.3s",
								}}
							>
								<div className='text-white text-[1.1rem] font-bold'>
									🎰 <span style={{ color: "#7d9fb9" }}>@{call.requester}</span>{" "}
									called{" "}
									<span style={{ color: "#3b428a" }}>{call.slotName}</span>
								</div>
								<div className='text-[#ffffffcc] text-sm mt-1 flex items-center gap-3'>
									{call.betAmount !== null && (
										<span>
											for{" "}
											<span style={{ color: "#7d9fb9" }}>
												${call.betAmount.toLocaleString()}
											</span>
										</span>
									)}
									{call.x250Hit && (
										<span
											className='px-2 py-1 ml-auto text-xs font-bold rounded-full'
											style={{
												backgroundColor: "#3b428a",
												color: "#ffffff",
												boxShadow: "0 0 8px #7d9fb9",
											}}
										>
											💥 250x HIT!
										</span>
									)}
								</div>
								{call.bonusCallName && (
									<div
										className='mt-1 text-sm italic'
										style={{ color: "#7d9fb9" }}
									>
										Bonus Call:{" "}
										<span className='font-bold'>{call.bonusCallName}</span>
									</div>
								)}
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
