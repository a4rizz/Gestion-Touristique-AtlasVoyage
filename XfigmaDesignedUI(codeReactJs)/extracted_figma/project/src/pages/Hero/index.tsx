import React from "react";
export default (props) => {
	return (
		<div className="flex flex-col bg-white">
			<div className="self-stretch pb-20 overflow-hidden">
				<div className="self-stretch relative">
					<div className="flex flex-col items-center self-stretch absolute bottom-[-56px] right-0 left-0">
						<div className="flex items-center bg-white pt-6 pb-10 px-7 gap-[30px] rounded-2xl" 
							style={{
								boxShadow: "0px 10px 30px #0F28421A"
							}}>
							<div className="flex flex-col shrink-0 items-start pr-[133px] gap-1">
								<span className="text-[#65717C] text-[11px]" >
									Destination
								</span>
								<span className="text-[#0F2942] text-[15px]" >
									Where would you like to go?
								</span>
							</div>
							<div className="flex flex-col shrink-0 items-start pr-[157px] gap-1">
								<span className="text-[#65717C] text-[11px]" >
									Check-in / Check-out Dates
								</span>
								<span className="text-[#0F2942] text-[15px]" >
									Add your travel dates
								</span>
							</div>
							<div className="flex flex-col shrink-0 items-start pr-[215px] gap-1">
								<span className="text-[#65717C] text-[11px]" >
									Guests
								</span>
								<span className="text-[#0F2942] text-[15px]" >
									2 travelers
								</span>
							</div>
							<button className="flex flex-col shrink-0 items-start bg-[#E06D53] text-left py-[13px] px-[49px] rounded-lg border-0"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#0F2942] text-sm" >
									Explore  ↗
								</span>
							</button>
						</div>
					</div>
					<div className="flex flex-col items-start self-stretch py-[89px]" 
						style={{
							background: "linear-gradient(180deg, #0F29428C, #0F294208)"
						}}>
						<div className="flex flex-col items-start mb-[124px] ml-[120px] gap-[22px]">
							<span className="text-white text-[11px] mr-[596px]" >
								GO FURTHER. FEEL CLOSER.
							</span>
							<span className="text-white text-[66px] w-[745px]" >
								Discover Hidden Gems &amp; Unforgettable Journeys
							</span>
							<span className="text-white text-[17px] w-[515px] mr-[230px]" >
								Extraordinary places. Genuine connections. Thoughtfully crafted journeys that stay with you long after you return.
							</span>
							<span className="text-white text-sm mr-[539px] 
								textDecorationLine: underline" >
								Find your kind of adventure   ↗
							</span>
						</div>
						<div className="flex flex-col items-end self-stretch">
							<div className="flex flex-col items-start mr-[129px]">
								<span className="text-white text-[10px] mr-[117px]" >
									POSTCARD FROM ITALY
								</span>
								<span className="text-white text-xl" >
									The timeless Amalfi Coast
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}