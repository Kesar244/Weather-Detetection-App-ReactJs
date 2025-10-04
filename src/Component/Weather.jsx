import React, { useEffect } from 'react'
import './Weather.css'
import search_icon from '../assets/search.png'
import weather_icon from '../assets/weather.png'
import snow_icon from '../assets/snow.png'
import rain_icon from '../assets/rain.png'
import sun_icon from '../assets/sun.png'
import humidity_icon from '../assets/humidity.png'
import drizzle1_icon from '../assets/drizzle1.png'
import drizzle2_icon from '../assets/drizzle2.png'


const Weather = () => {

    const search=async(city)=>{
            
            try {
                const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}
                &appid=${import.meta.env.VITE_APP_ID}&units=metric`

                const res= await fetch(url);
                const data= await res.json();
                console.log(data);

            } catch (error) {
                
            }
        }

        useEffect(()=>{
            search("London");
        },[])

    return (

        <div className='weather'>
            <div className='search-bar'>
                <input type='text' placeholder='Search' />
                <img src={search_icon} alt=''/>
            </div>
            <img src={sun_icon} className='weather-icon'/>
            <p className='temperature'>16℃</p>
            <p className='location'>London</p>
            <div className="weather-data">
                <div className="col">
                    <img src={humidity_icon} alt="" />
                    <div>
                        <p>91%</p>
                        <span>Humidity</span>
                    </div>
                </div>

                <div className="col">
                    <img src={weather_icon} alt="" />
                    <div>
                        <p>3.6 Km/h</p>
                        <span>Wind Speed</span>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Weather

