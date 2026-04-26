//Had to do research to find out how to put an image for each project 
//rather than just one universal image
function Projects() {
    const projects = [
      {
        title: "Exercise Tracker App",
        description:
          "A React Native App that incorporates exercise! Including 4 main, and different, kinds of exercise, it shows my ability to manipulate if statements and numbers within code. ",
        link: "https://yojannywn.github.io/native-exercise-app/",
        image: process.env.PUBLIC_URL + "/exercise.png"
      },
      {
        title: "Album List",
        description:
          "A personal project that includes a glimpse into my personal life by showing off albums from one of my favorite artists. This shows my relatively new ability and experience in CSS. A video walkthrough.",
        link: "https://youtu.be/3q2ObvcvoYc",
        image: process.env.PUBLIC_URL + "/sserafim.png"
      },
      {
        title: "Quiz App",
        description:
          "The Quiz App is the most recent project for a class. Using React Native App, it demonstrats abilities in arrays and different pages. One of my favorite projects I have done so far in class.",
        link: "https://yojannywn.github.io/quiz-app/",
        image: process.env.PUBLIC_URL + "/quiz.png"
      },
    ];
  
    return (
      <section className="page">
        <h1>Projects</h1>
  
        <div className="project-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <img src={project.image} alt={project.title} className="project-image" />
              <h2>{project.title}</h2>
              <p>{project.description}</p>
  
              <a href={project.link} target="_blank" rel="noreferrer">
                View Project
              </a>
            </div>
          ))}
        </div>
      </section>
    );
  }
  
  export default Projects;