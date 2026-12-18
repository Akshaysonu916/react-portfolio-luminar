import React from 'react'
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';

function Contact() {
  return (
    <Row>
    <Col>
    <h3 id='contact'>Let's Connect Me Through</h3>

    <FloatingLabel
        controlId="floatingInput"
        label="Your name"
        className="mb-3"
      >
        <Form.Control type="text" placeholder="Yourname" />
      </FloatingLabel>
      <FloatingLabel controlId="floatingphone" label="Phone" className='mb-3'>
        <Form.Control type="number" placeholder="Phone" />
      </FloatingLabel>
      <FloatingLabel
        controlId="floatingTextarea"
        label="Comments"
        className="mb-3"
      >
        <Form.Control as="textarea" placeholder="Leave a comment here" />
      </FloatingLabel>
      <FloatingLabel controlId="floatingTextarea2" label="Comments">
        <Form.Control
          as="textarea"
          placeholder="Leave a comment here"
          style={{ height: '100px' }}
        />
      </FloatingLabel>
       <div className='d-flex justify-content-center align-item-center mt-3'>
        <button className='btn px-4' style={{backgroundColor:"rgb(255, 174, 0)"}}>Connect</button>
       </div>
    </Col>
    <Col>
    <div className='d-flex flex-column justify-content-center align-items-center'>
    <h3 className='text-primary-emphasis text-center'>Get In Touch!</h3>
    <a href="tell:974612xxxx">974612xxxx</a>
    <a href="mailto:akshay@gmail.com">akshay@gmail.com</a>
    {/* <a href="#" download>Download</a> */}
    </div>
    </Col>
    </Row>
  )
}

export default Contact