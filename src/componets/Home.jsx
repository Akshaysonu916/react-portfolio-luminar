import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import profile from "../assets/profile.jpeg";
import "../app.css";

function Home() {
  return (
    <>
      <Container id="home">
        <Row className="mt-5" >
          <Col className="d-flex flex-column justify-content-center align-items-center">
            <h1 className="" style={{color:"rgb(255, 174, 0)"}}>Akshay Aneesh</h1>
            <h3>Full Stack Developer</h3>
            <button className=" rounded-pill" style={{backgroundColor:"rgb(255, 174, 0)"}}>Download My CV</button>
          </Col>
          <Col className="d-flex flex-column justify-content-center align-items-center">
            <img
              src={profile}
              alt=""
              id="profile"
              className="border rounded-circle"
              width={"300px"}
              height={"300px"}
            />
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Home;
