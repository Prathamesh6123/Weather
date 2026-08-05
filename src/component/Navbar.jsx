import Logo from '../assets/Logo.png'
import SearchIcon from '../assets/search.png'
import location from '../assets/location.png'
import { useState } from 'react'
import { toast } from 'react-toastify'

const NavBar = ({ onCitySearch, onLocationFetch }) => {
  const [serachQuery, setSearchQuery] = useState('')

  const handleSearchQuery = (e) => {
    setSearchQuery(e.target.value)
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (serachQuery) {
      onCitySearch(serachQuery)
      setSearchQuery('')
    }
  }

  const handleLocationClick = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords
          onLocationFetch(latitude, longitude)
          setSearchQuery('')
        },
        (error) => {
          console.log(error)
          toast.error("Geolocation is not supported by your browser")
        }
      )
    }
  }

  return (
    <div className="m-4">
      <div className="flex flex-col items-center justify-between gap-4 lg:flex-row">

        <img src={Logo} alt="logo" className="w-30 h-20 select-none" />

        <form onSubmit={handleSearchSubmit} className="relative flex items-center w-full max-w-md bg-white rounded-lg shadow-md">

          <img src={SearchIcon} alt="search"
            className="absolute left-3 w-4 h-4 select-none" />

          <input type="text"
            value={serachQuery}
            onChange={handleSearchQuery}
            placeholder="Search for your preferred city..."
            className="w-full py-2 pl-10 pr-4 text-sm text-gray-700 placeholder-gray-400 rounded-lg outline-none" />

          <button type='submit' className="bg-black text-white px-5 py-2 rounded-lg">
            Search
          </button>

        </form>

        <div onClick={handleLocationClick}
          className='flex items-center gap-3 px-4 text-sm font-medium text-white bg-green-500 rounded cursor-pointer'>
          <img src={location} alt="location" className="w-5 h-6" />
          <p>Current location</p>
        </div>

      </div>
    </div>
  );
};

export default NavBar;
