import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/esm/Button'
import { Link } from 'react-router-dom'
import Table from 'react-bootstrap/Table';
import {  deleteHistoryApi, getHistoryApi } from '../Services/allApi';


function History() {
  const [history, setHistory] = useState([])
  useEffect(() => {
    getHistory()
  }, [])
  const getHistory = async () => {
    try {
      const result = await getHistoryApi()
      console.log(result);
      setHistory(result.data)

    }
    catch (err) {
      console.log(err);

    }
  }
  const deletehistory=async(id)=>{
    try{
      const result1=await deleteHistoryApi(id)
      console.log(result1);
      if(result1.status>=200 && result1.status<300){
        getHistory()
      }      
    }
    catch(err){
      console.log(err);
      
    }

  }

  // const deleteHistory=async()=>{
  //   try{
  //     const result =await deleteHistoryApi()

  //   }catch(err){
  //     console.log(err)
  //   }
  // }
  return (
    <>
      <div className='d-flex justify-content-between align-items-center mt-4'>
        <h2 className='ms-3' style={{ fontSize: "30px" }}>Watch History</h2>
        <Link to={'/home'} className='text-decoration-none fw-bold text-white'>Back to<Button className='btn btn-danger rounded-circle me-3'> <i class='fa-solid fa-house' style={{ width: "15px" }}></i></Button></Link>
      </div>
     
          <div className='m-5'>
             { history.length>0 ?
              <Table className=' table striped bordered hover '>
                <thead>
                  <tr>
                    <th>Sl no</th>
                    <th>Caption</th>
                    <th>Youtube Url</th>
                    <th>date&Time</th>
                    <th>...</th>
                  </tr>
                </thead>
                <tbody>
                 
                      {
                        history.map((his,index)=>(
                          <tr className='text-white'>
                        <td>{index + 1}</td>
                        <td>{his.caption}</td>
                        <td><a href={his.youtubeUrl}>{his.youtubeUrl}</a></td>
                        <td>{his.dateTime}</td>
                        <td><button onClick={()=>deletehistory(his.id)} className='btn '><i className='fa-solid fa-trash text-danger'></i></button></td>
                      </tr>
                        ))
                      }
                </tbody>
              </Table>
              :
               <div className='text-danger mx-3 '>No Video Watched Yet</div>

              }
            </div>
          

      
    </>
  )
}

export default History