// ✏️ EDIT ME: all the text on your portfolio lives in this one file.
export const profile = {
  name: "Dhruv Nalawade",
  starName: "Dhruv Tara", // name shown under the star in the middlen  
  role: "Student & Robotics Intern",
  tagline: "I build machines that sense, think and move.",
  about:
    "I'm a student fascinated by robotics, embedded systems and AI. As a robotics intern I work on motion control, sensors and getting real hardware to behave in the real world.",
  email: "dhruv.nalawade29@gmail.com",
  links: [
    { label: "Amazon Builder Id", url: "https://builder.aws.com/community/@dhruv2905" },
    { label: "GitHub", url: "https://github.com/dhruvn2905" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/dhruv-nalawade-441939418/" },
    { label: "Youtube", url: "https://www.youtube.com/@D-arts" },
  ],
  skills: ["C++", "Python", "Arduino", "Solid Edge", "Artist", "Badminton"],
};

// Each project becomes a planet orbiting the core. Add, remove or change freely.
export const projects = [
  { title: "Line-Following Robot", year: "2025", color: "#5eead4", description: "A PID-tuned robot that follows tracks at speed using an IR sensor array.", tags: ["C++", "Arduino", "PID"] },
  { title: "Marvelous of Pipe Angiography (The Unclogger)", year: "2025", color: "#f472b6", description: "A remote-controlled device that can be sent into a pipeline to clean it up from the inside.", tags: ["Robotics", "Remote control", "Pipelines"] },
  { title: "Badminton Player", year: "2026", color: "#fbbf24", description: "Off the workbench and on the court: I play badminton.", tags: ["Sport", "Badminton"] },
  { title: "Artist", year: "2024", color: "#a78bfa", description: "Sketching, and physical art made out of cans and other found materials.", tags: ["Sketching", "Physical art", "Upcycling"] },
  { title: "Drone Telemetry", year: "2026", color: "#60a5fa", description: "Live flight data dashboard streamed from a quadcopter flight controller.", tags: ["Python", "MAVLink"] },
];
