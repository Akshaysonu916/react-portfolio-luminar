import React from 'react'
import ProgressBar from 'react-bootstrap/ProgressBar'
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function Skills() {
  return (
    <div className='mt-5 mx-5' id='skills'>
      <h3 className=' d-flex justify-content-center align-content-center m-4' style={{color:"rgb(255, 174, 0)"}}>Skills</h3>
      <Row>
        <Col className='d-flex justify-content-center flex-column'>
        <span>HTML</span>
        <ProgressBar now={90} label="90%" variant='danger'/>
        <span>Css</span>
        <ProgressBar now={90} label="90%" variant='primary'/>
        </Col>
        <Col className='d-flex justify-content-center flex-column'>
        <span>Js</span>
        <ProgressBar now={75} label="75%" variant='warning'/>
        <span>Python</span>
        <ProgressBar now={85} label="85%" variant='primary'/>
        </Col>
      </Row>
    </div>
  )
}

export default Skills