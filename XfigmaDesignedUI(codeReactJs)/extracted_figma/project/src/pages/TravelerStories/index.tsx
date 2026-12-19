import React from "react";
export default (props) => {
	return (
		<div className="flex flex-col bg-white">
			<div className="flex flex-col items-start self-stretch py-20 gap-6 overflow-hidden">
				<span className="text-[#65717C] text-[11px] ml-[120px]" >
					THE MEMORIES SAY IT ALL
				</span>
				<span className="text-[#0F2942] text-[42px] ml-[120px]" >
					A world of happy travelers
				</span>
				<span className="text-[#65717C] text-sm ml-[120px]" >
					★★★★★  4.9/5 from our community of curious travelers
				</span>
				<div className="flex items-center self-stretch mx-[120px] gap-6">
					<div className="flex flex-1 flex-col items-start bg-white py-7 pr-7 gap-5 rounded-[14px]">
						<span className="text-[#A74632] text-sm ml-7" >
							★★★★★
						</span>
						<span className="text-[#0F2942] text-[23px] w-[316px] ml-7" >
							“The kind of trip you couldn’t plan on your own. Our guide made Morocco feel like visiting an old friend.”
						</span>
						<div className="flex flex-col items-start self-stretch ml-7 gap-1">
							<span className="text-[#0F2942] text-[13px]" >
								Sophie &amp; James
							</span>
							<span className="text-[#65717C] text-[11px]" >
								A private journey through Morocco
							</span>
						</div>
					</div>
					<div className="flex flex-1 flex-col items-start bg-white py-7 pr-7 gap-5 rounded-[14px]">
						<span className="text-[#A74632] text-sm ml-7" >
							★★★★★
						</span>
						<span className="text-[#0F2942] text-[23px] w-[282px] ml-7" >
							“Every little detail was considered. Beautiful stays, incredible food, and time to simply be there.”
						</span>
						<div className="flex flex-col items-start self-stretch ml-7 gap-1">
							<span className="text-[#0F2942] text-[13px]" >
								Olivia M.
							</span>
							<span className="text-[#65717C] text-[11px]" >
								A slow escape to the Greek islands
							</span>
						</div>
					</div>
					<div className="flex flex-1 flex-col items-start bg-white py-7 pr-7 gap-5 rounded-[14px]">
						<span className="text-[#A74632] text-sm ml-7" >
							★★★★★
						</span>
						<span className="text-[#0F2942] text-[23px] ml-7" >
							“We came home with more than photographs. The people we met were the real highlight of our journey.”
						</span>
						<div className="flex flex-col items-start self-stretch ml-7 gap-1">
							<span className="text-[#0F2942] text-[13px]" >
								Daniel &amp; Maya
							</span>
							<span className="text-[#65717C] text-[11px]" >
								Nine unforgettable days in Bali
							</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}