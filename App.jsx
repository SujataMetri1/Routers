import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from '../Home'
import Registration from '../Registration'
import NotFound from '../NotFound'
import Profile from '../Profile'
import ProfileDetails from '../ProfileDetails'

function App() {
  return (
    <div>
      <nav>
        <Link to='/'>Home</Link>
        <Link to='/registration'>Registration</Link>
      </nav>

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/registration' element={<Registration />} />

        
        <Route path="/profile/:username" element={<Profile />}>
          <Route path="details" element={<ProfileDetails />} />
        </Route>

        {/* 404 */}
        <Route path='*' element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App