import React from "react";
export default (props) => {
	return (
		<div className="flex flex-col bg-white">
			<div className="flex flex-col items-start self-stretch py-20 gap-6 overflow-hidden">
				<span className="text-[#65717C] text-[11px] ml-[120px]" >
					MORE THAN A DESTINATION
				</span>
				<span className="text-[#0F2942] text-[44px] ml-[120px]" >
					Don’t just see it. Feel it.
				</span>
				<span className="text-[#65717C] text-base ml-[120px]" >
					Go beyond the guidebook, with experiences rooted in real connection.
				</span>
				<div className="flex items-center self-stretch mx-[120px] gap-6">
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/c4qaZItEhl/5mzwtynv_expires_30_days.png"} 
						className="flex-1 h-[390px] rounded-2xl object-fill"
					/>
					<img
						src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/c4qaZItEhl/3cmbx756_expires_30_days.png"} 
						className="flex-1 h-[390px] rounded-2xl object-fill"
					/>
				</div>
			</div>
		</div>
	)
}