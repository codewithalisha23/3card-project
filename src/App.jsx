import React from 'react';
import './style.css';

function App() {
  // Array of 3 developer profiles (Task 7 Challenge)
  const developers = [
    {
      id: 1,
      name: "ALISHAH HUSNAIN",
      profession: "Frontend Developer",
      experience: 1.5,
      bio: "Passionate about building pixel-perfect, accessible user interfaces and 3D web experiences.",
      skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind"],
      image: "https://i.pinimg.com/originals/c6/c4/1a/c6c41a4ef8029804342bd9771efcc4d9.jpg"
    },
    {
      id: 2,
      name: "ALI MOHAMMAD",
      profession: "UI/UX Engineer",
      experience: 3,
      bio: "Bridging the gap between beautiful design and clean, scalable React code.",
      skills: ["JavaScript", "React", "Figma", "CSS Modules", "Git"],
      image: "https://i.pinimg.com/736x/f5/03/4e/f5034e8386f7f6231436e8a67fd27ccf.jpg"
    },
    {
      id: 3,
      name: "FIZA KHAN",
      profession: "Full Stack React Developer",
      experience: 5,
      bio: "Specializing in Next.js, Node.js, and crafting high-performance web applications.",
      skills: ["React", "Node.js", "MongoDB", "TypeScript", "Next.js"],
      image: "https://i.pinimg.com/originals/87/b7/76/87b7764e3880ea224fe9dddab7dfcd71.jpg"
    }
  ];

  return (
    // Task 6: React Fragment wrapper to keep the DOM clean
    <>
      <header className="app-header">
        <h1>Developer Profiles</h1>
        <p>React Assignment #2 – JSX Deep Dive</p>
      </header>

      <main className="profiles-container">
        {developers.map((dev) => (
          /* Task 1 & 5: Profile Card with Class Names */
          <div key={dev.id} className="profile-card">
            
            {/* 3D Inner Content Glow Wrapper */}
            <div className="card-inner">
              
              {/* Profile Image */}
              <img 
                src={dev.image} 
                alt={dev.name} 
                className="profile-image" 
              />

              {/* Task 2: JSX Expressions for dynamic values */}
              <h2 className="profile-name">{dev.name}</h2>
              
              {/* Task 4: Inline Styling Example */}
              <p style={{ color: "#61dafb", fontWeight: "600", margin: "5px 0" }}>
                {dev.profession}
              </p>
              
              <p className="profile-experience">
                Experience: {dev.experience} {dev.experience === 1 ? 'year' : 'years'}
              </p>

              <p className="profile-bio">{dev.bio}</p>

              {/* Task 3: Skills List Rendering using .map() */}
              <div className="skills-section">
                <h3>Skills</h3>
                <ul className="skills-list">
                  {dev.skills.map((skill, index) => (
                    <li key={index}>{skill}</li>
                  ))}
                </ul>
              </div>

              {/* Contact Button */}
              <button className="contact-button">
                Connect with {dev.name.split(' ')[0]}
              </button>
              
            </div>
          </div>
        ))}
      </main>
    </>
  );
}

export default App;