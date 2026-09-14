import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react";
export default function WeatherApp(){
	const [weatherInfo ,setWeatherInfo]=useState({
		city:"Delhi",
		feelslike:24.48,
		temp:25.05,
		tempMin:25.05,
		tempMax:25.05,
		humidity:37,
		weather:"light rain"
	});
   let updateInfo=(newInfo)=>{
    setWeatherInfo(newInfo);
	}
	return (
		<div style={{textAlign:"center"}}>
			<h2>⛅WeatherNOW</h2>

    <SearchBox  updateInfo={updateInfo} />
			<InfoBox info={weatherInfo}/>
		</div>
	)
}