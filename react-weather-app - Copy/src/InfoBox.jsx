import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';
import "./InfoBox.css"
import AcUnitIcon from '@mui/icons-material/AcUnit';
export default function InfoBox({info}){
	const intial_URL="https://images.unsplash.com/photo-1722858343990-1604f540c15d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
	const HOT_URL="https://images.unsplash.com/photo-1534126163360-0810adcaef3e?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const RAIN_URL="https://media.istockphoto.com/id/1257951336/photo/transparent-umbrella-under-rain-against-water-drops-splash-background-rainy-weather-concept.jpg?s=612x612&w=0&k=20&c=lNvbIw1wReb-owe7_rMgW8lZz1zElqs5BOY1AZhyRXs="
  const COLD_URL="https://media.istockphoto.com/id/1064083590/photo/winter-scene-snowfall-in-the-woods.jpg?s=2048x2048&w=is&k=20&c=g_2y97bBk_Jbc0IHGBIl9cjNH7iQSbcyW3Fr6oSmuRY=";
	return (
	<div className="InfoBox"> 
	<div className="CardContainer"> 
	   <Card sx={{ maxWidth: 345, borderRadius: '20px', width: 500 }}>
      <CardMedia
        component="img"
        alt="green iguana"
        height="300"
        
        
        image={info.humidity>80?RAIN_URL:(info.temp>15)?HOT_URL:COLD_URL}
      />
         <CardContent  style={{backgroundColor:"#abe6f2ff"}}>
    <Typography gutterBottom variant="h5" component="div">
      {info.city}
    </Typography>

    <Typography 

      variant="body2"  
      component="span"
      sx={{ color: "black", backgroundColor: "blueviolet" }}

    >
      <p >Temperature = {info.temp}&deg;K</p>
      <p>Humidity = {info.humidity}</p>
      <p>Max Temperature = {info.tempMax}&deg;K</p>
      <p >Min Temperature = {info.tempMin}&deg;K</p>
      <p >Weather can be described as {info.weather}</p>
    </Typography>
  </CardContent>

     
    </Card>
	</div>
	</div>
	);
}