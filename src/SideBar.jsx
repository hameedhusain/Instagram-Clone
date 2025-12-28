import React from 'react'
import { useNavigate } from 'react-router-dom'
function SideBar() {
  const navigate=useNavigate();
  return (
    <>
    <div className='m-3 position-fixed'>
        <div className='d-flex flex-column gap-3'>
            <img className='logo-text' src="src\assets\Instagram-text.png"alt="Instagram" />
            <div><i className="bi bi-house-door-fill"></i>Home</div>
            <div><i className="bi bi-search"></i>search</div>
            <div><i className="bi bi-compass"></i>Explore</div>
            <div><i className="bi bi-play-btn"></i>Reals</div>
            <div><i className="bi bi-chat-dots"></i>Messages</div>
            <div><i className="bi bi-heart"></i>Notification</div>
            <div><i className="bi bi-plus-square"></i>Create</div>
            <div onClick={()=>{navigate('/profile')}}><i className="bi bi-person-circle"></i>Profile</div>
        </div>
        <div className='d-flex flex-column gap-3 position-fixed bottom-0 mb-3'>
          <div><i className="bi bi-hand-thumbs-up"></i>Threads</div>
          <div><i className="bi bi-list"></i>More</div>
        </div>
    </div>
    </>
  )
}

export default SideBar