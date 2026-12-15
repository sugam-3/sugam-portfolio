import type { ContentSection } from "@/types/content";

// Text in [square brackets] is a placeholder for you to fill in.
// Only write facts that are true.

export const aboutHeader = {
  eyebrow: "About",
  title: "Engineering, learning, and building.",
  description:
    "A closer look at my background, how I got into programming, and where I want to go.",
};

export const aboutSections: ContentSection[] = [
  {
    id: "background",
    eyebrow: "Background",
    title: "Engineering background",
    paragraphs: [
      "I'm an eighth-semester Computer Engineering student in Nepal, studying at Kathford College of Engineering & Management.",
      "I enjoy developing full-stack web applications, working with databases, and exploring artificial intelligence and machine learning. Through academic and personal projects, I've gained hands-on experience with Python, Django, React, PostgreSQL, and deep learning technologies. I enjoy learning new technologies and turning ideas into useful applications.",
    ],
  },
  {
    id: "programming-journey",
    eyebrow: "Journey",
    title: "Programming journey",
    paragraphs: [
      "My programming journey started with curiosity about how software works and how technology can solve real-world problems. As I explored different programming languages and development tools, I became interested in building applications, working with databases, and developing solutions that combine software engineering with artificial intelligence. Over time, academic projects and hands-on practice helped me turn that curiosity into a passion for software development.",
    ],
  },
  {
    id: "technical-interests",
    eyebrow: "Interests",
    title: "Full-stack development and AI/ML",
    paragraphs: [
      "My main technical interests are full-stack web development and artificial intelligence and machine learning. I enjoy building applications that connect frontend interfaces, backend systems, and databases to solve practical problems.",

    "I'm particularly interested in developing scalable web applications using Django, React, and PostgreSQL, as well as exploring computer vision, deep learning, and image classification. I want to continue improving my skills in these areas and work on projects that combine software development with intelligent technologies."
  
    ],
  },
  {
    id: "professional-goals",
    eyebrow: "Goals",
    title: "Professional goals",
    paragraphs: [
     "I want to build professional-quality projects, strengthen my software development skills, and work toward international career opportunities in software engineering.",

    "My goal is to grow as a full-stack developer, gain practical industry experience, and contribute to developing reliable and useful software solutions. I'm also interested in exploring AI and machine learning further, particularly computer vision and deep learning, while continuously learning new technologies and improving my problem-solving abilities.",
    ],
  },
];