import React, { useState } from 'react'
import Add from '../Components/Add'
import { Link } from 'react-router-dom'
import View from '../Components/View'
import Category from '../Components/Category'

function Home() {
  const [addvideoResponse, setAddVideoResponse]=useState({})
  return (
    <>
      <div className='container my-5 d-flex justify-content-between align-item-center'>
        <Add setAddVideoResponse={setAddVideoResponse} />
        <Link to={'/history'} className='text-decoration-none fw-bold text-danger'>Watch History</Link>

      </div>
      <div className='row ms-5'>
        <div className="col-lg-6 ">
          <h3 className='text-danger'>All videos </h3>
          <View addvideoResponse={addvideoResponse} />
        </div>
        <div className="col-lg-6 ">

          <Category />
          
        </div>

      </div>
    </>
  )
}

export default Home