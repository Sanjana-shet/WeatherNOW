import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css" ;
import { useState } from 'react';
export default function  SearchBox({updateInfo}){
	let[City,setCity]=useState("");
		let[error,setError]=useState(false);
	   const API_URL = "https://api.openweathermap.org/data/2.5/weather";
       const API_KEY = "bbd1b52e7230366e66dfbb2c1b07616e";
 
	let getWeatherInfo=async()=>{
		try{
       let respose=await fetch(`${API_URL}?q=${City}&appid=${API_KEY}`);
		 let jsonResponse=await respose.json();
		 console.log(jsonResponse);
		 let result={
			city:City,
			temp:jsonResponse.main.temp,
			tempMin:jsonResponse.main.temp_min,
			tempMax:jsonResponse.main.temp_max,
			humidity:jsonResponse.main.humidity,
			feelsLike:jsonResponse.main.feels_like,
			weather:jsonResponse.weather[0].description
		 };
		  console.log(result);
		  return result;
		}catch(err){
			throw err;
		 
		}
		
	}
	let  handleChange=(evt)=>{
		setCity(evt.target.value);
	};
	let handleSubmit= async(evt)=>{
		try{
        evt.preventDefault();
      console.log(City);
		setCity("");
	   let newInfo= await getWeatherInfo();
	   updateInfo(newInfo);
		} catch(err){
        	setError(true);
		}
		
	};
	return(
		<div className="SearchBox">
		<h3>Search For The Weather	</h3>
		  {/* the form will try to submit the data to the server and refresh/reload the page. */}
		<form onSubmit={handleSubmit}> 
         <TextField id="city" label="City Name" variant="outlined"  required  value={City} onChange={handleChange}/>
			<br></br><br></br>
			 <Button variant="contained" type="submit" >SEARCH</Button>
			 {error && <p style={{color:"red"}}> No such place exists !</p>};
		</form>
		</div>
	)
}