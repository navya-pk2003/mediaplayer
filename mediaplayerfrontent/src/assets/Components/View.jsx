import React, { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import VideoCard from './VideoCard'
import { getVideoApi } from '../Services/allApi'

function View({addvideoResponse}) {
  const [deleteVideoResponse, setDeleteVideoResponse]=useState({})
  const [allVideos, setAllVideo] = useState([])
  useEffect(() => {

    getAllVideos()

  }, [addvideoResponse,deleteVideoResponse])

  const getAllVideos = async () => {
    try {
      const result = await getVideoApi()
      console.log(result)
      setAllVideo(result.data)

    }
    catch (err) {
      console.log(err)
    }
  }

  return (
    <>

      <Row>
       {
        allVideos.length > 0 ? 
        allVideos.map(video=>(
           <Col lg={4} md={6} sm={12} >
                <VideoCard displayData={video} setDeleteVideoResponse={setDeleteVideoResponse} />

              </Col>
        ))
            
       :
       <div>No added Video yet</div>
       }


      </Row>
    </>
  )
}

export default View