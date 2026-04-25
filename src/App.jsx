import { useEffect, useState } from "react";
import "./App.css";

function App() {
  // Stores projects from Assignment 1 API
  const [projects, setProjects] = useState([]);

  // Stores skills from Assignment 1 API
  const [skills, setSkills] = useState([]);

  // Loading message while API data is being fetched
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This function gets data from both API endpoints
    async function fetchData() {
      try {
        const projectsResponse = await fetch("http://localhost:3000/api/projects");
        const skillsResponse = await fetch("http://localhost:3000/api/skills");

        const projectsData = await projectsResponse.json();
        const skillsData = await skillsResponse.json();

        setProjects(projectsData);
        setSkills(skillsData);
      } catch (error) {
        console.error("Error fetching API data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return (
    <div className="app">
      <header className="hero">
        <h1>Shreya Parmar</h1>
        <h2>Web Developer</h2>
        <p>
          I create responsive, user-friendly websites using modern web
          technologies.
        </p>
        <a href="#contact" className="btn">Contact Me</a>
      </header>

      <section className="section">
        <h2>My Skills</h2>

        {loading ? (
          <p>Loading skills...</p>
        ) : (
          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="card" key={skill._id}>
                <h3>{skill.label}</h3>
                <p className="category">{skill.category}</p>
                <p>{skill.description}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="section">
        <h2>My Projects</h2>

        {loading ? (
          <p>Loading projects...</p>
        ) : (
          <div className="projects-grid">
            {projects.map((project) => (
              <div className="card" key={project._id}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <p className="category">{project.category}</p>

                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank">
                    View Project
                  </a>
                )}

                {project.featured && <span className="badge">Featured</span>}
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="section contact" id="contact">
        <h2>Contact Me</h2>
        <p>Email: your-email@example.com</p>
        <p>LinkedIn: linkedin.com/in/your-profile</p>

        <form>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>
    </div>
  );
}

export default App;