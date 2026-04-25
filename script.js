const projects = [
  {
    title: "Fire Extinguisher Rover",
    type: "Targeting & Control Systems Lead",
    category: "product",
    image: "assets/fire-extinguisher-rover.jpg",
    imageAlt: "Fire extinguisher rover prototype with mounted water turret and PVC chassis",
    meta: "January 2026 - Current | Irvine, CA",
    summary:
      "Robotic rover capable of hitting targets with a water turret from over 30 inches away.",
    bullets: [
      "Led development of targeting systems by selecting, prototyping, and integrating hardware including servos, RF module, and camera.",
      "Managed 20+ member interdisciplinary team to integrate electronics into the rover's physical design, communicating with the mechanical team to engineer hardware around physical requirements.",
      "Raised $1,500 in additional funding from project sponsors by presenting a technical design report.",
    ],
    tags: ["Robotics", "Controls", "Servos", "RF module", "Camera"],
  },
  {
    title: "RC & Autonomous Rover Project",
    type: "Electronics Lead",
    category: "ux",
    image: "assets/rc-autonomous-rover.jpg",
    imageAlt: "RC and autonomous rover prototype with rounded green shell and front claw attachment",
    meta: "September 2024 - March 2025 | Irvine, CA",
    summary:
      "Power and control systems for a timed obstacle-course rover competition.",
    bullets: [
      "Optimized and integrated rover power and controls systems by developing wiring schematics, calibrating, soldering, and maintaining a network of 10+ electronic components.",
      "Placed 5th out of 38 teams by maintaining organization and efficiency throughout the design process and fostering a collaborative team environment.",
      "Presented a technical report on rover design to a panel of 4 engineers, highlighting timeline, design, and budget.",
    ],
    tags: ["Wiring schematics", "Power systems", "Controls", "Soldering", "Team leadership"],
  },
  {
    title: "555 Blinker PCB",
    type: "PCB Design",
    category: "engineering",
    image: "assets/555-blinker.png",
    imageAlt: "3D render of 555 blinker PCB layout with LED, resistors, capacitor, connector, and timer IC",
    meta: "March 2025",
    summary:
      "Through-hole PCB for an LED blinker circuit designed in KiCad.",
    bullets: [
      "Designed a through-hole PCB for an LED blinker circuit using KiCad's schematic capture and PCB editor.",
      "Laid out and routed 7 parts including connector, resistors, capacitors, LED, and 555 timer IC using PCB editor.",
      "Improved heat dissipation and signal integrity by creating ground fills on the front and back PCB layers.",
    ],
    tags: ["KiCad", "PCB layout", "555 timer", "Ground fills", "Signal integrity"],
  },
  {
    title: "Weather Station",
    type: "IoT Embedded System",
    category: "service",
    image: "assets/weather-station.png",
    imageAlt: "Breadboard weather station with ESP32 boards, sensors, battery, and LCD display showing temperature and humidity",
    meta: "March 2025",
    summary:
      "Outdoor-to-indoor monitoring system for temperature, light, and humidity data.",
    bullets: [
      "Constructed an IoT weather monitoring system that transmits outdoor ESP32 temperature, light, and humidity data to an indoor unit for real-time LCD display.",
      "Implemented wireless data transfer between 2 ESP32 boards using ESP-NOW Wi-Fi and I2C communication protocols.",
      "Resolved light sensor transmission issues by converting 32-bit sensor data into an 8-bit Wi-Fi packet format for accurate and consistent ESP-NOW display readings.",
    ],
    tags: ["ESP32", "ESP-NOW", "I2C", "LCD", "Sensors"],
  },
  {
    title: "Digital Stopwatch",
    type: "Arduino Firmware",
    category: "engineering",
    image: "assets/digital-stopwatch.png",
    imageAlt: "Breadboard digital stopwatch prototype with ESP32, buttons, buzzer, and red seven-segment display",
    meta: "March 2025",
    summary:
      "Interactive stopwatch with start, pause, reset, and configurable alarm buzzer behavior.",
    bullets: [
      "Engineered an interactive stopwatch with functional start and reset buttons plus a configurable alarm buzzer.",
      "Leveraged interrupts and interrupt handlers in Arduino code to implement start, pause, and reset functionality.",
      "Achieved millisecond accuracy for displayed time by implementing a third-party timer library.",
    ],
    tags: ["Arduino", "Interrupts", "Timer library", "Buzzer", "Firmware"],
  },
  {
    title: "Ipoduino: Arduino Music Player",
    type: "Embedded Audio",
    category: "product",
    image: "assets/ipoduino.png",
    imageAlt: "Breadboard Arduino music player prototype with ESP32, DFPlayer module, buttons, and external speaker",
    meta: "February 2025",
    summary:
      "MP3 player with Play/Pause and skip buttons for songs saved to a microSD card.",
    bullets: [
      "Created an MP3 player with Play/Pause and skip buttons capable of playing songs saved to a microSD card.",
      "Integrated the interface between a DFPlayer Mini MP3 module and ESP32 using the UART communication protocol.",
      "Ensured reliable input detection by configuring the ESP32's internal pull-up resistors for button reading pins.",
    ],
    tags: ["ESP32", "DFPlayer Mini", "UART", "microSD", "Pull-up resistors"],
  },
  {
    title: "Ultrasonic Trash Can",
    type: "Embedded Automation",
    category: "service",
    image: "assets/ultrasonic-trash-can.jpg",
    imageAlt: "Ultrasonic trash can prototype with ESP32 breadboard, ultrasonic sensor, and servo-actuated lid",
    meta: "December 2025",
    summary:
      "Automatically opening trash can powered by an ESP32-based embedded control system.",
    bullets: [
      "Designed and created an automatically opening trash can.",
      "Demonstrated understanding of servo motors, ultrasonic sensors, and ESP32 hardware integration.",
      "Programmed and debugged an ESP32-based embedded system to autonomously open the trash-can lid.",
    ],
    tags: ["ESP32", "Servo motor", "Ultrasonic sensor", "Embedded system", "Debugging"],
  },
];

const skills = [
  {
    name: "Languages",
    items: ["Python", "Java", "C", "Verilog"],
  },
  {
    name: "Software",
    items: ["Altium", "KiCad", "Embedded Linux", "Vivado", "SOLIDWORKS", "Microsoft Office"],
  },
  {
    name: "Microcontrollers",
    items: ["Raspberry Pi", "Arduino Mega", "ESP32"],
  },
  {
    name: "Engineering Strengths",
    items: ["Robotics", "PCB design", "Wireless communication", "Controls", "Technical reports"],
  },
];

const experience = [
  "Collaborated with a 5-person multidisciplinary team to complete clients' environmental site inspection requests by accompanying senior engineers on site visits across Baltimore city and county.",
  "Prepared industry standard environmental reports for 20+ clients to be reviewed by senior engineers by compiling and analyzing site samples and historical documents to warn clients of past and current hazards.",
  "Organized the company project database, improving accessibility and record accuracy by adding 200+ entries and meticulously labeling and sorting projects based on inspection type and project status.",
];

const projectGrid = document.querySelector("#project-grid");
const skillGroups = document.querySelector("#skill-groups");
const experienceList = document.querySelector("#experience-list");

projectGrid.innerHTML = projects
  .map(
    (project) => `
      <article class="project-card ${project.image ? "with-photo" : ""}">
        <div class="project-thumb ${project.category} ${project.image ? "has-image" : ""}">
          ${
            project.image
              ? `<img class="project-photo" src="${project.image}" alt="${project.imageAlt || `${project.title} project visual`}" loading="lazy" />`
              : ""
          }
          <span class="project-label">${project.type}</span>
        </div>
        <div class="project-body">
          <h3>${project.title}</h3>
          <p class="project-meta">${project.meta}</p>
          <p>${project.summary}</p>
          <ul class="detail-list">
            ${project.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
          </ul>
          <div class="tag-row" aria-label="${project.title} skills">
            ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
          </div>
        </div>
      </article>
    `
  )
  .join("");

skillGroups.innerHTML = skills
  .map(
    (group) => `
      <article class="skill-group">
        <h3>${group.name}</h3>
        <ul>
          ${group.items.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </article>
    `
  )
  .join("");

experienceList.innerHTML = experience
  .map((item) => `<article><p>${item}</p></article>`)
  .join("");

document.querySelector("#year").textContent = new Date().getFullYear();
