import React from "react";
import img1 from "../assets/WhatsApp Image 2025-09-28 at 16.55.39_4e0c1195.jpg"
import img2 from "../assets/Enjoy the moment, always smile.jpeg"
const team = [
  { name: "Jabir", position: "Frontend Developer", 
    bio: "React core architecture specialist keen on clean code paradigms.",
    image:img1
    },
  { name: "Ahmed", 
    position: "Backend Developer",
     bio: "Node & database cluster configuration specialist.",
     image:img2
     },
  { name: "Khadija",
     position: "UI/UX Designer",
      bio: "Creative designer focused on visual storytelling and accessible wireframes.",
       image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80" },
  { name: "Mohamed", 
    position: "Cloud Engineer",
     bio: "AWS/DevOps practitioner automating pipelines and server systems.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80" },
];

function About() {
  return (
    <div className="py-16 px-4 max-w-7xl mx-auto text-center">
      <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">About Us</h1>
      <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-12">
        We are a team of passionate engineers, designers,
         and problem solvers dedicated to creating high-impact software.
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {team.map((member, index) => (
          <div key={index} className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm hover:shadow-md 
          p-6 border border-slate-100 dark:border-slate-700 transition">
            <img src={member.image} alt={member.name} className="w-24 h-24 
            mx-auto rounded-full object-cover ring-4 ring-blue-100 dark:ring-slate-700" />
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mt-4">{member.name}</h3>
            <p className="text-blue-600 dark:text-blue-400 font-medium text-xs mb-3">{member.position}</p>
            <p className="text-slate-500 dark:text-slate-300 text-xs leading-relaxed">{member.bio}</p>
          </div>
        ))}
      </div>
      
    </div>
  );
}

export default About;