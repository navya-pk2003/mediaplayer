import React, { useState } from 'react'
import { Modal } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';
import { deleteVideoApi, saveHistoryApi } from '../Services/allApi';

function VideoCard({displayData,setDeleteVideoResponse}) {
  console.log(displayData)
  
    const [show, setShow] = useState(false);
  
      const handleClose = () => setShow(false);
      const handleShow = async() =>{
   const {caption,youtubeUrl}=displayData
   const localTime =new Date()
   const dateTime=localTime.toLocaleString()
   const history={caption,youtubeUrl,dateTime}
   try{
   const result=await saveHistoryApi(history)

   }catch(err){
    console.log(err)
   }
   

    setShow(true);
      }
      const deleteVideo=async()=>{
        try{
          const result=await deleteVideoApi(displayData?.id)
          console.log(result)
          if(result.status>=200 && result.status<300){
            setDeleteVideoResponse(result)
          }
          
            
        }catch(err){
          console.log(err)
        }
      }
  return (
<>
          <div>
            <Card  className='mb-3' style={{ width: '11rem',height:'15rem' }}>
            <Card.Img onClick={handleShow} className=' img-thumbnail img-fluid  ' style={{height:'175px'}} variant="top" src={displayData.imageUrl} />
            <Card.Body>
              <Card.Title  className='text-white d-flex fw-bold '>{displayData.caption}
                <button onClick={deleteVideo} className='btn'><i className='fa-solid fa-trash text-danger '></i></button>
              </Card.Title>
             
            </Card.Body>
          </Card>
          </div>
           <Modal
                    show={show}
                    onHide={handleClose}
                    size='lg'
                >
                    <Modal.Header closeButton>
                        <Modal.Title className='text-danger'>{displayData.caption}</Modal.Title>
                    </Modal.Header>
                    <Modal.Body className='border mx-4  '>
            <iframe className='border border-info w-100' width="560" height="315"
             src={`${displayData.youtubeUrl}?autoplay=1`} title="YouTube video player"
              frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                    </Modal.Body>
                    
                </Modal>
        
</>
)
}

export default VideoCard