import React from "react";
export default (props) => {
	return (
		<div className="flex flex-col bg-white">
			<div className="self-stretch bg-[#FAF8F5] overflow-hidden">
				<div className="flex items-center self-stretch bg-[#FAF8F5] py-5 px-20">
					<span className="text-[#0F2942] text-[28px]" >
						AtlasVoyage
					</span>
					<div className="flex-1 self-stretch">
					</div>
					<span className="text-[#0F2942] text-[13px] mr-10" >
						Destinations     Experiences     Packages     About Us     Reviews
					</span>
					<span className="text-[#0F2942] text-xs mr-10" >
						EN / USD ⌄
					</span>
					<span className="text-[#0F2942] text-[13px] mr-[41px]" >
						Sign In
					</span>
					<button className="flex flex-col shrink-0 items-start bg-[#E06D53] text-left py-[13px] px-[18px] rounded-lg border-0"
						onClick={()=>alert("Pressed!")}>
						<span className="text-[#0F2942] text-sm" >
							Plan My Trip  ↗
						</span>
					</button>
				</div>
				<div className="self-stretch relative pb-20">
					<div className="flex flex-col items-center self-stretch absolute bottom-6 right-0 left-0">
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
				<div className="flex flex-col items-start self-stretch pt-[38px]">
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
					<div className="flex items-center self-stretch mb-[72px] mx-[120px] gap-6">
						<div className="flex flex-1 flex-col items-start bg-white rounded-[14px]" 
							style={{
								boxShadow: "0px 6px 20px #0F28420D"
							}}>
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/c4qaZItEhl/salt7dt0_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/c4qaZItEhl/cflqxni8_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/c4qaZItEhl/6ikkljkt_expires_30_days.png"} 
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
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/c4qaZItEhl/d2iut373_expires_30_days.png"} 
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
				<div className="flex flex-col items-start self-stretch bg-[#F0EDE7] py-14 gap-8">
					<span className="text-[#0F2942] text-4xl ml-[120px]" >
						Thoughtfully planned. Beautifully lived.
					</span>
					<div className="flex items-start self-stretch mx-[120px] gap-8">
						<div className="flex flex-1 flex-col items-start gap-1.5">
							<span className="text-[#A74632] text-[28px]" >
								✧
							</span>
							<span className="text-[#0F2942] text-base" >
								Curated Local Guides
							</span>
							<span className="text-[#65717C] text-[13px] w-[250px]" >
								Meet the people who bring each place to life.
							</span>
						</div>
						<div className="flex flex-1 flex-col items-start gap-1.5">
							<span className="text-[#A74632] text-[28px]" >
								◷
							</span>
							<span className="text-[#0F2942] text-base" >
								24/7 Travel Support
							</span>
							<span className="text-[#65717C] text-[13px]" >
								A real person, here for you at every step.
							</span>
						</div>
						<div className="flex flex-1 flex-col items-start gap-1.5">
							<span className="text-[#A74632] text-[28px]" >
								↻
							</span>
							<span className="text-[#0F2942] text-base" >
								Flexible Booking
							</span>
							<span className="text-[#65717C] text-[13px] w-[231px]" >
								Plans change. We help you find a new way.
							</span>
						</div>
						<div className="flex flex-1 flex-col items-start gap-1.5">
							<span className="text-[#A74632] text-[28px]" >
								✓
							</span>
							<span className="text-[#0F2942] text-base" >
								Thoughtful, Fair Pricing
							</span>
							<span className="text-[#65717C] text-[13px] w-[195px]" >
								Exceptional journeys. No hidden surprises.
							</span>
						</div>
					</div>
				</div>
				<div className="flex flex-col items-start self-stretch py-20 gap-6">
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
							src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/c4qaZItEhl/5oi1cuv6_expires_30_days.png"} 
							className="flex-1 h-[390px] rounded-2xl object-fill"
						/>
						<img
							src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/c4qaZItEhl/06cx055b_expires_30_days.png"} 
							className="flex-1 h-[390px] rounded-2xl object-fill"
						/>
					</div>
				</div>
				<div className="flex flex-col items-start self-stretch bg-[#F0EDE7] py-[72px] gap-6">
					<span className="text-[#65717C] text-[11px] ml-[120px]" >
						EXPERTLY CRAFTED, ENTIRELY YOURS
					</span>
					<div className="flex justify-between items-start self-stretch mx-[120px]">
						<span className="text-[#0F2942] text-[42px]" >
							Your journey, beautifully arranged
						</span>
						<span className="text-[#0F2942] text-[13px]" >
							View all packages   ↗
						</span>
					</div>
					<div className="flex items-start self-stretch mx-[120px] gap-6">
						<div className="flex flex-1 flex-col items-start bg-white rounded-[14px]">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/c4qaZItEhl/7k4knm7i_expires_30_days.png"} 
								className="w-96 h-60 rounded-[14px] object-fill"
							/>
							<div className="flex flex-col items-start self-stretch py-6 pr-6 gap-2.5">
								<span className="text-[#A74632] text-[9px] ml-6" >
									BESTSELLER  ·  PRIVATE JOURNEY
								</span>
								<span className="text-[#0F2942] text-[27px] w-[250px] ml-6" >
									Morocco, beyond the ordinary
								</span>
								<span className="text-[#65717C] text-xs ml-6" >
									Marrakech · Atlas Mountains · Sahara
								</span>
								<span className="text-[#65717C] text-[11px] ml-6" >
									8 days / 7 nights   ·   Handpicked stays
								</span>
								<div className="flex justify-between items-start self-stretch pt-3 ml-6">
									<span className="text-[#0F2942] text-xs" >
										From $1,450 / person
									</span>
									<span className="text-[#0F2942] text-xs" >
										Details ↗
									</span>
								</div>
							</div>
						</div>
						<div className="flex flex-1 flex-col items-start bg-white rounded-[14px]">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/c4qaZItEhl/xk79zq26_expires_30_days.png"} 
								className="w-96 h-60 rounded-[14px] object-fill"
							/>
							<div className="flex flex-col items-start self-stretch py-6 pr-6 gap-2.5">
								<span className="text-[#A74632] text-[9px] ml-6" >
									SMALL GROUP  ·  CULTURAL ESCAPE
								</span>
								<span className="text-[#0F2942] text-[27px] ml-6" >
									The art of slow island living
								</span>
								<span className="text-[#65717C] text-xs ml-6" >
									Athens · Santorini · Naxos
								</span>
								<span className="text-[#65717C] text-[11px] ml-6" >
									10 days / 9 nights   ·   Handpicked stays
								</span>
								<div className="flex justify-between items-start self-stretch pt-3 ml-6">
									<span className="text-[#0F2942] text-xs" >
										From $2,190 / person
									</span>
									<span className="text-[#0F2942] text-xs" >
										Details ↗
									</span>
								</div>
							</div>
						</div>
						<div className="flex flex-1 flex-col items-start bg-white rounded-[14px]">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/c4qaZItEhl/otapm2rm_expires_30_days.png"} 
								className="w-96 h-60 rounded-[14px] object-fill"
							/>
							<div className="flex flex-col items-start self-stretch py-6 pr-6 gap-2.5">
								<span className="text-[#A74632] text-[9px] ml-6" >
									SMALL GROUP  ·  CULTURAL ESCAPE
								</span>
								<span className="text-[#0F2942] text-[27px] ml-6" >
									Bali, in perfect balance
								</span>
								<span className="text-[#65717C] text-xs ml-6" >
									Ubud · Sidemen · Uluwatu
								</span>
								<span className="text-[#65717C] text-[11px] ml-6" >
									9 days / 8 nights   ·   Handpicked stays
								</span>
								<div className="flex justify-between items-start self-stretch pt-3 ml-6">
									<span className="text-[#0F2942] text-xs" >
										From $1,780 / person
									</span>
									<span className="text-[#0F2942] text-xs" >
										Details ↗
									</span>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="flex flex-col items-start self-stretch py-20 gap-6">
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
				<div className="self-stretch pb-20 px-[120px]">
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
				<div className="self-stretch bg-[#0F2942] pt-16 px-[120px]">
					<div className="flex items-start self-stretch mb-12">
						<div className="flex flex-1 flex-col items-start mr-[70px] gap-4">
							<span className="text-white text-3xl" >
								AtlasVoyage
							</span>
							<span className="text-[#CAD4DD] text-sm w-[258px]" >
								For the places that move you.\nFor the people you meet along the way.
							</span>
							<span className="text-[#CAD4DD] text-xs" >
								Thoughtful travel. Lasting connections.
							</span>
						</div>
						<div className="flex flex-1 justify-between items-center mr-[70px]">
							<div className="flex flex-col shrink-0 items-start pr-[108px] gap-3">
								<span className="text-white text-sm" >
									Explore
								</span>
								<span className="text-[#CAD4DD] text-xs" >
									Destinations
								</span>
								<span className="text-[#CAD4DD] text-xs" >
									Experiences
								</span>
								<span className="text-[#CAD4DD] text-xs" >
									Packages
								</span>
								<span className="text-[#CAD4DD] text-xs" >
									Our story
								</span>
							</div>
							<div className="flex flex-col shrink-0 items-start pr-[37px] gap-3">
								<span className="text-white text-sm" >
									We’re here to help
								</span>
								<span className="text-[#CAD4DD] text-xs" >
									Contact us
								</span>
								<span className="text-[#CAD4DD] text-xs" >
									Travel FAQs
								</span>
								<span className="text-[#CAD4DD] text-xs" >
									Booking terms
								</span>
								<span className="text-[#CAD4DD] text-xs" >
									Privacy policy
								</span>
							</div>
						</div>
						<div className="flex flex-1 flex-col items-start gap-3.5">
							<span className="text-white text-[21px]" >
								A little wanderlust, delivered.
							</span>
							<span className="text-[#CAD4DD] text-xs" >
								New places, stories, and journeys. In your inbox.
							</span>
							<div className="flex justify-between items-center self-stretch bg-[#203D55] py-3 px-4 rounded-lg">
								<span className="text-[#CAD4DD] text-xs" >
									Your email address
								</span>
								<span className="text-white text-xs" >
									Join  →
								</span>
							</div>
							<span className="text-[#CAD4DD] text-[9px]" >
								By subscribing, you agree to our privacy policy.
							</span>
						</div>
					</div>
					<div className="flex justify-between items-start self-stretch pt-[25px] mb-7">
						<span className="text-[#CAD4DD] text-[10px]" >
							© 2026 AtlasVoyage. All rights reserved.
						</span>
						<span className="text-[#CAD4DD] text-[11px]" >
							Instagram   ·   Pinterest   ·   Facebook
						</span>
					</div>
				</div>
			</div>
		</div>
	)
}