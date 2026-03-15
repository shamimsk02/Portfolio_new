import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Assistant Engineer</h4>
                <h5>Lumino Jupiter Solar LLP | Kolkata</h5>
              </div>
              <h3>2020</h3>
            </div>
            <p>
              Designing and reviewing mechanical and civil drawings. Meeting and taking approvals from client. Planning and Execution at site.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Systems Engineer</h4>
                <h5>Infosys Ltd | Kolkata</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Developed efficient and maintainable code according to business objectives and needs of clients. Restructured and developed the URL navigation of the application with enhanced functionality which improved the navigation experience of the users by 33%. Creating user stories and tasks with proper effort estimates before development of features. Increased website performance by optimizing front-end and back-end code for faster loading times. Writing REST APIs and integrating it with frontend. Writing unit test cases for the developed code. Collaborated with cross-functional teams to ensure seamless integration of front-end and back-end components.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineer</h4>
                <h5>Deltek | Remote</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Delivered high-quality solutions by proactively identifying and resolving critical bugs, improving system stability and user experience. Spearheaded the migration from traditional grid structures to AG Grid, enhancing performance, scalability, and user interactivity across multiple product modules. Leveraged cutting-edge AI tools and Agentic AI to optimize workflows and explore innovative automation strategies. Collaborated in an Agile environment, ensuring timely delivery of features and seamless integration with cross-functional teams.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
