import React, { useEffect, useState } from 'react';
import axios from 'axios';

function About() {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/skills');
      setSkills(response.data);
    } catch (error) {
      console.error('Error fetching skills:', error);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">About Me</h1>
      
      <div className="bg-gray-800 p-8 rounded-lg mb-12">
        <p className="text-lg leading-relaxed mb-4">
          I'm a passionate full-stack developer with expertise in building modern web applications. 
          I love turning complex problems into simple, elegant solutions.
        </p>
        <p className="text-lg leading-relaxed">
          When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, 
          or enjoying the outdoors.
        </p>
      </div>

      <h2 className="text-2xl font-bold mb-6">Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map(skill => (
          <div key={skill._id} className="bg-gray-800 p-6 rounded-lg">
            <h3 className="font-bold text-blue-400 mb-2">{skill.name}</h3>
            <p className="text-sm text-gray-400">{skill.category}</p>
            <p className="text-sm mt-2 text-yellow-400">{skill.level}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
