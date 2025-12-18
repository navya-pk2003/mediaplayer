import React from 'react'
import { Link } from 'react-router-dom'
import Card from 'react-bootstrap/Card';

function Landing() {
  return (
    <>
      {/* first section */}
      <div className=" container container-fluid m-5 d-flex  ">
        <div className=' mt-5 d-flex flex-column  '>
          <h3 className=' my-3' style={{ fontFamily: 'Momo Signature, cursive' }}>Welcome to <span className='text-success'>Media player</span></h3>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dicta accusantium aperiam quibusdam, adipisci vitae ipsum officia quaerat nisi illum possimus reiciendis eum quae iure sit ipsa eaque? Quia, obcaecati quo.</p>
          <Link to='/home'><button className='btn btn-success mt-3'>Get Started</button></Link>

        </div>
        <div className="col-lg-6 mt-5 p-5 ">
          <img style={{ width: "300px" }} className='img-fluid rounded-5 shadow-2 ms-5 ' src="https://img1.picmix.com/output/stamp/normal/0/3/8/7/1717830_3d8d3.gif" alt="" />
        </div>
      </div>
      {/* Features */}
      <div className='d-flex justify-content-center mt-5'>
        <h3 className='text-danger' style={{ fontFamily: 'Momo Signature, cursive' }}>Features</h3>
      </div>
      <div className='row m-5 d-flex justify-content-between align-item-center'>
        <div className='col-lg-4'>
          <Card className='p-3 rounded' style={{ width: '18rem' }}>
            <Card.Img variant="top" src="https://static.vecteezy.com/system/resources/previews/021/190/084/original/settings-filled-icon-in-transparent-background-basic-app-and-web-ui-bold-line-icon-eps10-free-vector.jpg" />
            <Card.Body>
              <Card.Title className='text-danger fw-bold'>Managing videos</Card.Title>
              <Card.Text className='text-white' >
                Some quick example text to build on the card title and make up the
                bulk of the card's content.
              </Card.Text>
            </Card.Body>
          </Card>
        </div>
        <div className='col-lg-4'>
          <Card className='p-3 rounded' style={{ width: '18rem' }}>
            <Card.Img className=' bg-white' variant="top" src="https://www.pngmart.com/files/23/Black-Folder-PNG-Picture.png" />
            <Card.Body>
              <Card.Title className='text-danger fw-bold'>Categorize Videos</Card.Title>
              <Card.Text className='text-white'>
                Some quick example text to build on the card title and make up the
                bulk of the card's content.
              </Card.Text>
            </Card.Body>
          </Card>
        </div>
        <div className='col-lg-4'>
          <Card className='p-3 rounded' style={{ width: '18rem' }}>
            <Card.Img className=' bg-white' variant="top" src="https://img.freepik.com/premium-vector/profit-graph-draw-graph-that-shows-sharp-upward-trend-with-black-ink-indicating-increase_1076610-1344.jpg?w=2000" />
            <Card.Body>
              <Card.Title className='text-danger fw-bold'>Managing History</Card.Title>
              <Card.Text className='text-white'>
                Some quick example text to build on the card title and make up the
                bulk of the card's content.
              </Card.Text>
            </Card.Body>
          </Card>
        </div>

      </div>
      {/* Last section */}

      <div className='m-5'>
        <div className="row border p-3 border-info border-5 rounded">
          <div className='col-lg-6'>
            <h4 style={{ fontFamily: 'Momo Signature, cursive' }} className='text-warning fw-bold mb-5'>Simple,Fast and Powerfull</h4>
            <div className='mt-3'>
              <p><span className='text-danger'>Play Everything:</span>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur mollitia, dolore cupiditate iusto blanditiis nulla ullam quos debitis! Quibusdam excepturi veniam temporibus, totam ex distinctio soluta hic laudantiu
                m nostrum dignissimos?</p>
              <p><span className='text-danger'>Manage Videos:</span>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur mollitia, dolore cupiditate iusto blanditiis nulla ullam quos debitis! Quibusdam excepturi veniam temporibus, totam ex distinctio soluta hic laudantiu
                m nostrum dignissimos?</p>
              <p><span className='text-danger'>Watch History:</span>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur mollitia, dolore cupiditate iusto blanditiis nulla ullam quos debitis! Quibusdam excepturi veniam temporibus, totam ex distinctio soluta hic laudantiu
                m nostrum dignissimos?</p>
            </div>
          </div>
        
        <div className="col-lg-6">
          <iframe className='w-100 h-full'  height="320" src="https://www.youtube.com/embed/w5w6o2QEDvg?si=qZll7WWyh03PCCZ1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
        </div>

      </div>
    </>
  )
}

export default Landing