import React, { useState } from 'react'
import './app.css';
import { FaSearch } from 'react-icons/fa';
import 'bootstrap/dist/css/bootstrap.min.css'
import { FaMapPin } from 'react-icons/fa6';
import { FaTemperatureHalf } from 'react-icons/fa6';
import { BiBody } from "react-icons/bi";

const App = () => {
  const [City, setCity] = useState('');
  const [weatherDetails, setWeather] = useState(null);

  let API_KEY = '751d66e130befad396405dc13796a57c';
  async function fatchData(e) {
    e.preventDefault();
    let res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${City}&appid=${API_KEY}&units=metric`);
    let data = await res.json();
    console.log(data)
    if (data.cod == 404) {
      setWeather(undefined)
    } else {
      setWeather(data)
    }
  }

  return (
    <div className="container-fluid m-0 p-0">
      <div className="header bg-info p-3">
        <div className="logo fs-2 text-light text-center mb-2">Weather App</div>
        <form onSubmit={(e) => fatchData(e)} className="search d-flex gap-2">
          <input type="text" value={City} onChange={(event) => setCity(event.target.value)} className='form-control' placeholder='Enter City' required />
          <button type='submin' className='btn btn-primary '><FaSearch /></button>
        </form>
      </div>
      <div className="main d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
        <div className="card shadow ">
          {weatherDetails == undefined ? 'Data Not Fund' :
            <div className='card-body  mx-2 p-2'>
              <h3 className='card-title'><FaMapPin/>{weatherDetails.name}, {weatherDetails.sys.country}</h3>
              <h4 className='card-subtitle'><FaTemperatureHalf/>{weatherDetails.main.temp}</h4>
              <p className="card-text">
                <img src={`http://openweathermap.org/img/wn/${weatherDetails.weather[0].icon}.png`} alt={weatherDetails.weather[0].description}/> {weatherDetails.weather[0].description}
              </p>
               <div className="row mt-4 p-3">
            <div className="col-md-6">
              <div className="card p-1 shadow-sm">
                <p>coord:{weatherDetails.coord.lon}</p>
                <p> gust:{weatherDetails.wind.gust}</p>
              </div>
            </div>
            <div className="col-md-6"><div className="card p-1 shadow-sm">
                <p> speed:{weatherDetails.wind.speed}</p>
                <p> deg:{weatherDetails.wind.deg}</p>
              </div></div>
          </div>
            </div>
          }
         
        </div>
      </div>
      <footer></footer>
    </div>
  )
}

export default App