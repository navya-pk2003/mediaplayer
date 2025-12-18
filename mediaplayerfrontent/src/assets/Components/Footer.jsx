import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <>
    <div className='row g-5  p-5'>
        <div className='col-lg-6'>
            <h2 className='text-white px-2'style={{fontFamily:'Dancing Script'}}>  
  <i className="fa-solid fa-photo-film "></i>{''}
                  Media player</h2>
                <p style={{fontFamily:'Edu NSW ACT Cursive'}} className='my-3 text-danger '>Lorem ipsum dolor sit amet consectetur 
                    adipisicing elit. Obcaecati earum commodi facere voluptate nisi 
                    numquam excepturi sint saepe dolore architecto, impedit, amet sunt temporibus deserunt, unde aspernatur veritatis. Corporis, expedita?

                </p>
        
        </div>
        <div className='col-lg-1'>
           
            <h3 className='text-danger fw-bold'>Links</h3>
             <div className='mt-4'>
            <Link className='text-decoration-none text-white d-block' to={'/'}>Landing</Link>
            <Link className='text-decoration-none text-white d-block' to={'/'}>History</Link>
            <Link className='text-decoration-none text-white d-block' to={'/'}>Home</Link>
        </div>
         </div>
       
        
        <div className='col-lg-1 '>
            
            <h3 className='text-danger fw-bold px-2'>Guides</h3>
            <div className='mt-4 px-2 '>
            <Link className='text-decoration-none text-white d-block' to={'/'}>React</Link>
            <Link className='text-decoration-none text-white d-block' to={'/'}>Recat-Bootstrap</Link>
            <Link className='text-decoration-none text-white d-block' to={'/'}>REact-Router</Link>

      </div>
        </div>
        <div className='col-lg-4  '>
           
            <h3 className='text-danger px-5'>Contact Us</h3>
             <div className='mt-4'>
                <div className='d-flex px-5'>
                    
                    <input style={{width:'200px'}} type="text" className='form-control ' placeholder='enter Email' />
                    <button className='btn ms-2 btn-danger'><i className='fa-solid fa-arrow-right'></i></button>
                </div>
                <div className="d-flex mt-4  px-5 ">
                    <i className='fa-brands fa-github fa-xl me-3 text-white'></i>
                     <i className='fa-brands fa-linkedin fa-xl me-3 text-white'></i>
                      <i className='fa-brands fa-facebook fa-xl me-3 text-white'></i>
                       <i className='fa-brands fa-twitter fa-xl me-3 text-white'></i>
                       <i className='fa-brands fa-instagram fa-xl me-3 text-white'></i>
                        <i className='fa-solid fa-phone fa-xl me-3 text-white'></i>
                </div>
            </div>
       </div>
       </div>
           
    </>
  )
}

export default Footer