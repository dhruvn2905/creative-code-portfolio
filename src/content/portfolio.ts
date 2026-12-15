// ✏️ EDIT ME: all the text on your portfolio lives in this one file.
export const profile = {
  name: "Dhruv Nalawade",
  starName: "Dhruv Tara", // name shown under the star in the middle
  role: "Student & Robotics Intern",
  tagline: "I build machines that sense, think and move.",
  about:
    "I'm a student fascinated by robotics, embedded systems and AI. As a robotics intern I work on motion control, sensors and getting real hardware to behave in the real world.",
  email: "you@example.com",
  links: [
    { label: "GitHub", url: "https://github.com/" },
    { label: "LinkedIn", url: "https://linkedin.com/" },
  ],
  skills: ["C++", "Python", "ROS 2", "Arduino", "OpenCV", "CAD", "Raspberry Pi", "PID control"],
};

// Each project becomes a planet orbiting the core. Add, remove or change freely.
export const projects = [
  { title: "Line-Following Robot", year: "2025", color: "#5eead4", description: "A PID-tuned robot that follows tracks at speed using an IR sensor array.", tags: ["C++", "Arduino", "PID"] },
  { title: "Robotic Arm Vision", year: "2025", color: "#f472b6", description: "A 4-axis arm that spots colored objects with OpenCV and picks them up.", tags: ["Python", "OpenCV", "Servos"] },
  { title: "Autonomous Rover", year: "2026", color: "#fbbf24", description: "Internship project: a ROS 2 rover that maps a room and avoids obstacles.", tags: ["ROS 2", "LiDAR", "SLAM"] },
  { title: "Gesture Glove", year: "2024", color: "#a78bfa", description: "A glove with flex sensors that controls a robot hand wirelessly.", tags: ["ESP32", "Sensors"] },
  { title: "Drone Telemetry", year: "2026", color: "#60a5fa", description: "Live flight data dashboard streamed from a quadcopter flight controller.", tags: ["Python", "MAVLink"] },
];
