//for this we have to run the database

import React from 'react'
import SideBar from './SideBar'
import Feed from './feed'
import Suggestion from './Suggestion'

function App() {
  return (
    <>
    <div className='d-flex vh-100'>
      <div className='w-20'><SideBar/></div>
      <div className='w-50 '><Feed/></div>
      <div className='w-30'><Suggestion/></div>
    </div>
    </>
  )
}


export default App