import React from "react";
export default (props) => {
	return (
		<div className="flex flex-col bg-white">
			<div className="self-stretch pb-20 px-[120px] overflow-hidden">
				<div className="flex items-start self-stretch mb-[72px]">
					<div className="flex flex-col shrink-0 items-start pr-[92px] mr-[90px] gap-4">
						<span className="text-[#65717C] text-[11px]" >
							A LITTLE PEACE OF MIND
						</span>
						<span className="text-[#0F2942] text-[38px] w-[276px]" >
							Good questions.\nHonest answers.
						</span>
						<span className="text-[#65717C] text-sm" >
							Our travel specialists are always happy to help.
						</span>
					</div>
					<div className="flex flex-1 flex-col gap-5">
						<div className="flex flex-col items-start self-stretch pb-[21px] gap-2">
							<span className="text-[#0F2942] text-[17px]" >
								Can I tailor a journey to my interests?
							</span>
							<span className="text-[#65717C] text-[13px]" >
								Absolutely. Every private journey can be shaped around your pace, passions, and preferred places to stay.
							</span>
						</div>
						<div className="flex flex-col items-start self-stretch pb-[21px] gap-2">
							<span className="text-[#0F2942] text-[17px]" >
								What’s included in my trip?
							</span>
							<span className="text-[#65717C] text-[13px]" >
								Your itinerary clearly lists stays, experiences, transfers, and meals, so you know exactly what to expect.
							</span>
						</div>
						<div className="flex flex-col items-start self-stretch pb-[21px] gap-2">
							<span className="text-[#0F2942] text-[17px]" >
								What if my travel plans change?
							</span>
							<span className="text-[#65717C] text-[13px]" >
								Your specialist will walk you through the flexible options and cancellation terms for your chosen journey.
							</span>
						</div>
					</div>
				</div>
				<div className="flex items-center self-stretch bg-[#0F2942] py-12 px-[60px] gap-[60px] rounded-2xl">
					<div className="flex flex-1 flex-col items-start gap-4">
						<span className="text-[#EFB29E] text-[10px]" >
							MADE FOR THE WAY YOU TRAVEL
						</span>
						<span className="text-white text-[42px] w-[492px]" >
							Your next great story\nstarts with a conversation.
						</span>
						<span className="text-[#D2DCE2] text-sm" >
							Tell us what you dream of. We’ll take care of the details.
						</span>
					</div>
					<div className="flex flex-col items-start w-[270px] gap-3">
						<button className="flex flex-col items-center self-stretch bg-[#E06D53] text-left py-[15px] rounded-lg border-0"
							onClick={()=>alert("Pressed!")}>
							<span className="text-[#0F2942] text-sm" >
								Plan My Trip   ↗
							</span>
						</button>
						<span className="text-[#D2DCE2] text-[11px]" >
							No obligation. Just inspiration.
						</span>
					</div>
				</div>
			</div>
		</div>
	)
}