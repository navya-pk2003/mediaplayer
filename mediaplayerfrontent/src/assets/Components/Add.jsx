import React from 'react'
import { useState } from 'react';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { toast, ToastContainer } from 'react-toastify';
import { addVideoApi } from '../Services/allApi';



function Add({setAddVideoResponse}) {

    const [show, setShow] = useState(false);
    const[videoDetails, setVideoDetails]=useState({caption:"",imageUrl:"",youtubeUrl:""})

    const [invalidUrl,setInvalidUrl]=useState(false)

    console.log(videoDetails)
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const getEmbedUtrl=(url)=>{
          if(url.includes("v=")){
            const videoId=url.split("v=")[1].slice(0,11)
            setVideoDetails({...videoDetails,youtubeUrl:`https://www.youtube.com/embed/${videoId}`}) 
            setInvalidUrl(false)

          }else{
            setVideoDetails({...videoDetails,youtubeUrl:""})
            setInvalidUrl(true)
          }

    }
    const handleUpload=async()=>{

        const {caption,imageUrl,youtubeUrl}=videoDetails
        if(caption&&imageUrl&&youtubeUrl){
            //api call
            try{
        const result=await addVideoApi(videoDetails)
           console.log(result)
           if(result.status>=200 && result.status<300 ){
            setAddVideoResponse(result)
            toast.success(`${result.data.caption} added your collection`)
            handleClose()
            setVideoDetails({caption:"",imageUrl:"",youtubeUrl:""})
           }
            }
            catch(err){
                console.log(err);
                
            }

        }else{
            toast.warning("enter the field completely")
        }

    }
    return (

        <>
            <ToastContainer position="top-right" autoClose={5000}  closeOnClick={false} theme="colored" />

            <div>
                <h3>Upload New Videos <button onClick={handleShow} className='btn btn-danger rounded-circle fw-bold'><i class='fa-solid fa-plus '></i></button></h3>
                <Modal
                    show={show}
                    onHide={handleClose}
                    backdrop="static"
                    keyboard={false}
                >
                    <Modal.Header closeButton>
                        <Modal.Title className='text-danger'>Video Details!!</Modal.Title>
                    </Modal.Header>
                    <p className='ms-4'> Please fill the following fields</p>
                    <Modal.Body className=' mx-4  '>
          <div className='border border-danger border-3 p-3'>
             <FloatingLabel
        controlId="floatingInput"
        label="Video Caption"
        className="mb-3"
      >
        <Form.Control type="text" placeholder="Video Caption" onChange={(e)=>setVideoDetails({...videoDetails,caption:e.target.value})} />
      </FloatingLabel>
      <FloatingLabel controlId="floatingInput" label="Image Url" className='mb-3'>
        <Form.Control  onChange={(e)=>setVideoDetails({...videoDetails,imageUrl:e.target.value})}  type="text" placeholder="Image Url" />
      </FloatingLabel> 
      <FloatingLabel controlId="floatingInput" label="Youtube Url">
        <Form.Control  onChange={(e)=>getEmbedUtrl(e.target.value)} type="text" placeholder="Youtube Url" />
      </FloatingLabel> 
    {
        invalidUrl&&
          <div className='text-danger fw-bold mt-2'>
    invalid Youtube Url
 </div>
    }
    

          </div>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleClose}>
                            Close
                        </Button>
                        <Button onClick={handleUpload} className='btn btn-danger' variant="primary">Upload</Button>
                    </Modal.Footer>
                </Modal>
            </div>
        </>

    )
}

export default Add