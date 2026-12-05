/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Bullet with a bold lead phrase, as in the CV
const lead = (boldText, rest) => (
  <>
    <b>{boldText}</b>
    {rest}
  </>
);

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Jimmy Tan",
  title: "Hi all, I'm Jimmy",
  subTitle: (
    <>
      Computer scientist focused on machine learning and computer vision.
      Master's thesis at the Ommer Lab (CompVis),{" "}
      <b>the lab behind Stable Diffusion</b>, on 3D reconstruction with novel
      view synthesis models, coming close to the state-of-the-art VGGT with
      about 5% of its parameters. Industry experience at Mercedes-Benz
      Consulting and Infineon.
    </>
  ),
  resumeLink: "resume.pdf", // Set to empty to hide the "Download my resume" button (the file is src/containers/greeting/resume.pdf)
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/JimmyTan2000",
  linkedin: "https://www.linkedin.com/in/jimmy-tan-503431233/",
  gmail: "tanjimmy2000@gmail.com",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "Skills",
  subTitle: "The languages, frameworks and tools I work with.",
  skills: [
    emoji("⚡ Programming: Python, Java, JavaScript, Kotlin (Android), SQL"),
    emoji(
      "⚡ Machine Learning: PyTorch, TensorFlow, Scikit-learn, NumPy, Pandas, Matplotlib, Seaborn, Computer Vision, Diffusion Models, NLP, Self-Hosted LLMs"
    ),
    emoji(
      "⚡ Cloud & Tools: AWS, Docker, Kubernetes, Linux, Git, NoSQL, ROS 2, OutSystems, Power BI"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "Java",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "Kotlin (Android)",
      fontAwesomeClassname: "fab fa-android"
    },
    {
      skillName: "SQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "AWS",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "Docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "Linux",
      fontAwesomeClassname: "fab fa-linux"
    },
    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git-alt"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "LMU Munich",
      logo: require("./assets/images/LMU.png"),
      subHeader: "M.Sc. in Computer Science",
      duration: "Oct 2024 – Nov 2026 · Munich, Germany",
      desc: (
        <>
          Specialisation: Artificial Intelligence | Final Grade: 1.41 (1.0 =
          best; ~93%), <b>First Class</b> equivalent
        </>
      ),
      descBullets: [
        <>
          <b>Thesis:</b>{" "}
          <i>
            Adapting Self-Supervised Novel View Synthesis Models for 3D
            Reconstruction
          </i>
          , written at the Ommer Lab (CompVis),{" "}
          <b>the lab behind Stable Diffusion</b>
        </>,
        lead(
          "Fine-tuned a self-supervised NVS model",
          ", pretrained on unlabelled video, to predict depth and camera poses."
        ),
        lead(
          "Showed that pretraining drives pose and depth accuracy",
          ": versus training from scratch, it raised pose AUC@30 from 0.09 to 0.63, cut depth error (AbsRel) from 0.247 to 0.130, and raised depth accuracy (δ₁) from 0.696 to 0.886."
        ),
        lead(
          "Came close to the state-of-the-art VGGT",
          " with about 5% of its parameters and under 1% of its training compute."
        )
      ]
    },
    {
      schoolName: "Deggendorf Institute of Technology",
      logo: require("./assets/images/thd.jpg"),
      subHeader: "B.Sc. in Artificial Intelligence",
      duration: "Oct 2020 – May 2024 · Deggendorf, Germany",
      desc: (
        <>
          Final Grade: 1.9 (1.0 = best; ~85%), <b>Second Class Upper</b>{" "}
          equivalent
        </>
      ),
      descBullets: [
        <>
          <b>Thesis:</b>{" "}
          <i>Evaluation and Improvement of Question-Generation Models</i>,
          written at Mercedes-Benz Consulting GmbH
        </>,
        lead(
          "Compared over 10 automatic metrics",
          " with human ratings to find the best way to evaluate question generation."
        ),
        lead(
          "Improved the RQUGE metric",
          " with an LLM-based penalty, raising its correlation with human ratings from 0.51 to 0.75."
        )
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: false, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "70%"
    },
    {
      Stack: "Programming",
      progressPercentage: "60%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const infineonLogo = require("./assets/images/infineon_logo.jpeg");
const straiqrLogo = require("./assets/images/straiqr_logo.jpeg");
const mercedesLogo = require("./assets/images/mercedes_benz_consulting_gmbh_logo.jpeg");

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Working Student, Digital Solutions",
      company: "Infineon Technologies AG",
      companylogo: infineonLogo,
      date: "Dec 2025 – May 2026",
      desc: "Munich, Germany",
      descBullets: [
        lead(
          "Built an OutSystems (low-code) web application",
          " that lets the reliability labs manage their test samples and structures."
        ),
        lead(
          "Developed the UI and backend logic",
          ", extended the Oracle database, and built REST APIs to import existing data."
        )
      ]
    },
    {
      role: "Freelance Software Developer",
      company: "straiqr.ai GmbH",
      companylogo: straiqrLogo,
      date: "Sep 2024 – Oct 2024",
      desc: "Remote, Germany",
      descBullets: [
        lead(
          "Built an OCR prototype for banks",
          " that extracts, classifies, and checks key data from scanned contracts."
        )
      ]
    },
    {
      role: "Bachelor's Thesis",
      company: "Mercedes-Benz Consulting GmbH",
      companylogo: mercedesLogo,
      date: "Oct 2023 – Jun 2024",
      desc: "Leinfelden-Echterdingen, Germany",
      descBullets: [
        lead(
          "Wrote bachelor's thesis",
          " on evaluating and improving question-generation models."
        ),
        lead(
          "Helped build an LLM-based multi-agent system",
          " with Microsoft AutoGen for a separate generative AI spin-off."
        )
      ]
    },
    {
      role: "Working Student, Data Analytics & AI",
      company: "Mercedes-Benz Consulting GmbH",
      companylogo: mercedesLogo,
      date: "Mar 2023 – Jul 2023",
      desc: "Leinfelden-Echterdingen, Germany",
      descBullets: [
        lead(
          "Led knowledge transfer sessions",
          " on the chatbot's AWS architecture and wrote deployment guides for Amazon EKS."
        ),
        lead(
          "Led the architecture design",
          " of a new Rasa chatbot and coordinated requirements across teams."
        )
      ]
    },
    {
      role: "Intern, Data Analytics & AI",
      company: "Mercedes-Benz Consulting GmbH",
      companylogo: mercedesLogo,
      date: "Sep 2022 – Feb 2023",
      desc: "Leinfelden-Echterdingen, Germany",
      descBullets: [
        lead(
          "Planned and built a conversational AI chatbot",
          " with Rasa, including NLU model training."
        ),
        lead(
          "Built the cloud infrastructure",
          " with Docker, Kubernetes, Helm, and AWS (EKS, Lambda, DynamoDB, Cognito)."
        ),
        lead(
          "Deployed the chatbot to production",
          " independently, documented it, and presented it to the whole company."
        )
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Projects section (uses developerFolio's "big projects" cards)

const bigProjects = {
  title: "Projects",
  subtitle: "Recent university projects",
  projects: [
    {
      projectName: "Grip Echo: Wearable Grip Feedback via Sensory Substitution",
      projectDesc: (
        <>
          <i>LMU Munich · Mar 2026</i>
          <br />A wearable device (team of 2) that helps people with peripheral
          neuropathy feel their grip: a Raspberry Pi Pico reads fingertip force
          sensors and drives a servo that tightens a forearm strap. I wrote the
          firmware and built the prototype, including sensor auto-calibration,
          vibration and LED feedback.
        </>
      ),
      footerLink: [
        {
          name: "Watch Demo",
          url: "https://drive.google.com/file/d/1Q_uDiszhkz_89HPz3XDDD9vov4XMFad2/view"
        }
      ]
    },
    {
      projectName:
        "Kinetic Kitchens: Proactive Human-Robot Interaction for Kitchen Tasks",
      projectDesc: (
        <>
          <i>LMU Munich · Feb 2026</i>
          <br />I led a team of 4 to build a proactive kitchen assistant with a
          Kinova Gen3 arm, ROS 2 and Home Assistant. It fetches a cup on a
          fatigue signal, starts the coffee machine on a thumbs-up, and tidies
          up when the user leaves. People and gestures are detected with YOLOv8
          and MediaPipe.
        </>
      ),
      footerLink: [
        {
          name: "Watch Demo",
          url: "https://drive.google.com/file/d/1-w3Q1T6eNG1sKqIdXHLBz0NjwTI0jlZ_/view"
        }
      ]
    },
    {
      projectName:
        "Scalable Interpolant Transformers for Novel View Synthesis & Pose Estimation",
      projectDesc: (
        <>
          <i>LMU Munich · May 2025</i>
          <br />
          Implemented a Scalable Interpolant Transformer (SiT), a Diffusion
          Transformer (DiT) trained with flow matching, and conditioned it on
          camera pose. One model does both novel view synthesis and pose
          estimation by solving the flow ODE in either direction.
        </>
      )
    },
    {
      projectName:
        "High-Performance Quantum Simulator: Matrix Product State (MPS) Optimization",
      projectDesc: (
        <>
          <i>LMU Munich · Sep 2025</i>
          <br />
          Built a quantum circuit simulator from scratch in NumPy using Matrix
          Product States (MPS), and simulated bit-flip and phase-flip noise with
          Monte Carlo sampling to measure the fidelity of Grover's algorithm.
          Made simulation 2.7× faster on deep circuits and cut memory use for a
          64-qubit Bernstein–Vazirani circuit from 8 TB to under 300 GB.
        </>
      )
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements & Certifications 🏆"),
  subtitle:
    "A hackathon award, a certificate, and reference letters from my employers.",

  achievementsCards: [
    {
      title: "CERN GridWars Hackathon: 1st Runner-Up",
      subtitle: "Hackathon held by CERN during the CERN Spring Campus 2024",
      image: require("./assets/images/CERN_logo.png"),
      imageAlt: "CERN logo",
      footerLink: [
        {
          name: "Hackathon Award",
          url: "https://drive.google.com/file/d/1uSvT3-qaLFqX_4LBoK1sLmy53hYMN3tG/view"
        },
        {
          name: "Certificate of Participation",
          url: "https://drive.google.com/file/d/1ejZOVQl-8TU_AApGoCAOnVaDKfc8bBmX/view"
        }
      ]
    },
    {
      title: "Data Analytics and Databases on AWS",
      subtitle: "Coursera course certificate by Amazon Web Services, Oct 2024",
      icon: "fab fa-aws",
      imageAlt: "Amazon Web Services",
      footerLink: [
        {
          name: "View Certificate",
          url: "https://www.coursera.org/account/accomplishments/verify/HUZ4GT6OO9I8"
        }
      ]
    },
    {
      title: "Infineon Technologies: Working Student",
      subtitle: "Reference letter",
      image: infineonLogo,
      imageAlt: "Infineon Technologies logo",
      footerLink: [
        {
          name: "View Reference Letter",
          url: "https://drive.google.com/file/d/1H0Wksq7K-8Be3f5srBnYNICqwn3CEXqb/view"
        }
      ]
    },
    {
      title: "Mercedes-Benz Consulting: Bachelor's Thesis",
      subtitle: "Reference letter",
      image: mercedesLogo,
      imageAlt: "Mercedes-Benz Consulting logo",
      footerLink: [
        {
          name: "View Reference Letter",
          url: "https://drive.google.com/file/d/1Gcl4gXyAPEGEVFBQqFZ1YeK7l_iKsghq/view"
        }
      ]
    },
    {
      title: "Mercedes-Benz Consulting: Working Student",
      subtitle: "Reference letter",
      image: mercedesLogo,
      imageAlt: "Mercedes-Benz Consulting logo",
      footerLink: [
        {
          name: "View Reference Letter",
          url: "https://drive.google.com/file/d/1jvbJ9Alb_meZaAXeNR4lZNBtRygO0_9F/view"
        }
      ]
    },
    {
      title: "Mercedes-Benz Consulting: Internship",
      subtitle: "Reference letter",
      image: mercedesLogo,
      imageAlt: "Mercedes-Benz Consulting logo",
      footerLink: [
        {
          name: "View Reference Letter",
          url: "https://drive.google.com/file/d/1kE4ZAalXnou-t9Oro-VPCJKrvqXuR6sC/view"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section, used for my publication, project reports and live projects

const blogSection = {
  title: "Publication, Reports & Live Projects",
  subtitle: "My seminar paper, project reports, and a game you can play.",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://bib.nm.ifi.lmu.de/pdf/semQC25proceedings.pdf",
      title:
        "Measurement-Based Quantum Computing: Deriving Universality via Cluster States",
      description:
        "Seminar paper in the Proceedings of the Seminar on Selected Topics in Quantum Computing, LMU Munich, 2026 (pp. 49–56)."
    },
    {
      url: "https://jimmytan2000.github.io/thd-robot-programming-report-webserver/",
      title: "Robot Programming Report",
      description:
        "Report on a maze-solving robot project with ROS 2 and Python."
    },
    {
      url: "https://tanjimmy.itch.io/the-quest-for-a-cleaner-world",
      title: "EcoQuest Game: Platformer",
      description: "Try out this platformer game that I created!"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: false // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+491774061215",
  email_address: "tanjimmy2000@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
