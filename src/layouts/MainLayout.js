import { Outlet } from 'react-router-dom'

import SideBar from '../components/SideBar/SideBar.jsx'

const MainLayout = () => {
  return (
    <>
      <SideBar />
      <Outlet />
    </>
  )
}

export default MainLayout
