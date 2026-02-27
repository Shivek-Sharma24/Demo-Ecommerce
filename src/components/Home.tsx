import React from 'react'
import AllCards from './AllCards'
import Sidebar from './Sidebar'
const Home = () => {
  return (
    <>
    <Sidebar/>
    <AllCards/>
    </>
  )
}

export default React.memo(Home)
