import React from 'react'
import { Outlet } from 'react-router-dom'
import LeftSideBar from './components/LeftSideBar'

const MainLayout = () => {
  return (
    <div className="flex">
      <LeftSideBar />

      <div className="flex-1">
        <Outlet />  {/* This will load either Home or Profile */}
      </div>
    </div>
  )
}

export default MainLayout
