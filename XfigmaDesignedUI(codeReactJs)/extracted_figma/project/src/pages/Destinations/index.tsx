import React from "react";
export default (props) => {
	return (
		<div className="flex flex-col bg-white">
			<div className="flex flex-col items-start self-stretch pt-[38px] overflow-hidden">
				<span className="text-[#65717C] text-[11px] mb-8 ml-[120px]" >
					YOUR NEXT CHAPTER
				</span>
				<div className="flex justify-between items-start self-stretch mb-8 mx-[120px]">
					<span className="text-[#0F2942] text-[42px]" >
						Places that move you
					</span>
					<span className="text-[#0F2942] text-[13px]" >
						Explore all destinations   ↗
					</span>
				</div>
				<div className="flex items-center self-stretch mb-8 mx-[120px]">
					<span className="text-[#A74632] text-[13px] mr-[29px] 
						textDecorationLine: underline" >
						All
					</span>
					<span className="text-[#65717C] text-[13px] mr-[31px]" >
						Beach
					</span>
					<span className="text-[#65717C] text-[13px] mr-[31px]" >
						Desert
					</span>
					<span className="text-[#65717C] text-[13px] mr-[31px]" >
						Mountains
					</span>
					<span className="text-[#65717C] text-[13px]" >
						Cultural
					</span>
				</div>
				<div className="flex items-center self-stretch mb-12 mx-[120px] gap-6">
					<div className="flex flex-1 flex-col items-start bg-white rounded-[14px]" 
						style={{
							boxShadow: "0px 6px 20px #0F28420D"
						}}>
						<img
							src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/c4qaZItEhl/demhio2m_expires_30_days.png"} 
							className="w-[282px] h-[270px] rounded-[14px] object-fill"
						/>
						<div className="flex flex-col items-start self-stretch py-5 gap-1.5">
							<span className="text-[#65717C] text-[10px] ml-5" >
								MOROCCO
							</span>
							<span className="text-[#0F2942] text-[27px] ml-5" >
								Marrakech
							</span>
							<span className="text-[#65717C] text-xs ml-5" >
								★ 4.9  ·  5 Days
							</span>
							<div className="flex flex-col items-center pt-2 ml-5">
								<span className="text-[#0F2942] text-[15px]" >
									From $450
								</span>
							</div>
						</div>
					</div>
					<div className="flex flex-1 flex-col items-start bg-white rounded-[14px]" 
						style={{
							boxShadow: "0px 6px 20px #0F28420D"
						}}>
						<img
							src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/c4qaZItEhl/mepknvmb_expires_30_days.png"} 
							className="w-[282px] h-[270px] rounded-[14px] object-fill"
						/>
						<div className="flex flex-col items-start self-stretch py-5 gap-1.5">
							<span className="text-[#65717C] text-[10px] ml-5" >
								GREECE
							</span>
							<span className="text-[#0F2942] text-[27px] ml-5" >
								Santorini
							</span>
							<span className="text-[#65717C] text-xs ml-5" >
								★ 4.9  ·  7 Days
							</span>
							<div className="flex flex-col items-center pt-2 ml-5">
								<span className="text-[#0F2942] text-[15px]" >
									From $890
								</span>
							</div>
						</div>
					</div>
					<div className="flex flex-1 flex-col items-start bg-white rounded-[14px]" 
						style={{
							boxShadow: "0px 6px 20px #0F28420D"
						}}>
						<img
							src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/c4qaZItEhl/ba6posrt_expires_30_days.png"} 
							className="w-[282px] h-[270px] rounded-[14px] object-fill"
						/>
						<div className="flex flex-col items-start self-stretch py-5 pl-5 gap-1.5">
							<span className="text-[#65717C] text-[10px]" >
								INDONESIA
							</span>
							<span className="text-[#0F2942] text-[27px]" >
								Ubud
							</span>
							<span className="text-[#65717C] text-xs" >
								★ 4.8  ·  6 Days
							</span>
							<div className="flex flex-col items-center pt-2">
								<span className="text-[#0F2942] text-[15px]" >
									From $620
								</span>
							</div>
						</div>
					</div>
					<div className="flex flex-1 flex-col items-start bg-white rounded-[14px]" 
						style={{
							boxShadow: "0px 6px 20px #0F28420D"
						}}>
						<img
							src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/c4qaZItEhl/of5551ym_expires_30_days.png"} 
							className="w-[282px] h-[270px] rounded-[14px] object-fill"
						/>
						<div className="flex flex-col items-start self-stretch py-5 gap-1.5">
							<span className="text-[#65717C] text-[10px] ml-5" >
								MOROCCO
							</span>
							<span className="text-[#0F2942] text-[27px] ml-5" >
								The Sahara
							</span>
							<span className="text-[#65717C] text-xs ml-5" >
								★ 5.0  ·  4 Days
							</span>
							<div className="flex flex-col items-center pt-2 ml-5">
								<span className="text-[#0F2942] text-[15px]" >
									From $540
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}