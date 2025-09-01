// script.js

// Projects array
const projects = [
  { title: "Portfolio Website", link: "#" },
  { title: "Simple Calculator", link: "#" },
  { title: "To-Do List Web App", link: "#" }
];

// Populate projects into HTML
const projectList = document.getElementById("projectList");

projects.forEach(project => {
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.href = project.link;
  a.textContent = project.title;
  a.target = "_blank";
  li.appendChild(a);
  projectList.appendChild(li);
});