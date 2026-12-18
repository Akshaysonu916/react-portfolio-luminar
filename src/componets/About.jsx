
import React from 'react'

function About() {
  return (
    <div className="container py-5" id="about">

      <h2 className="text-center fw-bold mb-2">
        About <span style={{color:"rgb(255, 174, 0)"}}>Me</span>
      </h2>

      <div className="mx-auto rounded mb-4" 
           style={{ width: "60px", height: "4px", color:"rgb(255, 174, 0)" }}
           >
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-9">

          <p className="text-center fs-5 lh-lg text-secondary">
            I'm a passionate and aspiring Full Stack Web Developer
            with a Bachelor's degree in Information Technology.
            I enjoy building modern, responsive, and user-friendly
            web applications while continuously exploring new technologies.
          </p>

          <p className="text-center fs-5 lh-lg text-secondary">
            My primary interests are <span className="" style={{color:"rgb(255, 174, 0)"}}>Python, Django, React.js</span>,
            and AI integration. I love solving problems, learning
            new concepts, and turning creative ideas into practical solutions.
          </p>

          <p className="text-center fs-5 lh-lg text-secondary">
            I'm continuously improving my technical skills through
            hands-on projects and real-world development experiences.
            My goal is to become a skilled Full Stack Developer and
            build impactful applications that solve real-world problems.
          </p>

          <h5 className="text-center fw-semibold mt-4" style={{color:"rgb(255, 174, 0)"}}>
            Always learning, always building, and always growing.
          </h5>

        </div>
      </div>

    </div>
  )
}

export default About
