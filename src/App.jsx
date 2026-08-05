import Navbar from './component/Navbar'
import CityAndTime from './component/CityAndTime'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useState } from 'react'

const App = () => {

  const [cityName, setCityName] = useState('')
  const [lat, setLat] = useState(null)
  const [lon, setLon] = useState(null)

  const handleCitySearch = (city) => {
    setCityName(city)
    setLat(null)
    setLon(null)
  }

  const handleLocationFetch = (latitude, longitude) => {
    setLat(latitude)
    setLon(longitude)
  }

  return (
    <div className='container mx-auto'>
      <ToastContainer />
      <div className='w-full h-full'>
        <Navbar onCitySearch={handleCitySearch} onLocationFetch={handleLocationFetch} />
      </div>
      <div>
        <CityAndTime cityName={cityName} lat={lat} lon={lon} setLat={setLat} setLon={setLon} />
      </div>
    </div>
  )
}

export default App
