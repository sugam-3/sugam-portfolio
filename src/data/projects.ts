import type { Project } from "@/types/project";

// To add images later: put the file in public/projects/<slug>/ and set
//   cover: { src: "/projects/<slug>/cover.png", alt: "Describe the image" }
// An empty src ("") shows a placeholder box instead of an image.

export const projects: Project[] = [
  
{
  slug: "smart-municipal-infrastructure-damage-detection-and-maintenance-management-system-using-yolov11",
  title: "Smart Municipal Infrastructure Damage Detection and Maintenance Management System Using YOLOv11",

  summary:
    "An AI-powered system that uses YOLOv11 to detect infrastructure damage, including potholes, road cracks, building cracks, and bridge cracks, from uploaded images. It records GPS locations, damage severity, and detection details to help municipalities monitor reported issues and manage maintenance activities efficiently.",

  category: "AI/ML",
  status: "In progress",
  featured: true,

  technologies: [
    "Python",
    "YOLOv11",
    "Deep Learning",
    "Computer Vision",
    "React Native",
    "Flask",
    "MySQL",
    "OpenStreetMap",
    "GPS Integration"
  ],

  githubUrl:
    "https://github.com/sugam-3/Smart-Municipal-Infrastructure-Damage-Detection-and-Maintenance-Management-System-Using-Yolov11",

  overview:
    "A mobile-based smart infrastructure monitoring system designed to help municipalities identify, report, and manage damage to public infrastructure using artificial intelligence and location-based technologies.",

  problem:
    "Municipalities often face difficulties identifying, documenting, and tracking infrastructure damage such as potholes, road cracks, building cracks, and bridge cracks. Traditional reporting and inspection processes can be time-consuming and make maintenance coordination difficult.",

  objectives: [
    "Develop an AI-based system to detect different types of infrastructure damage using YOLOv11.",
    "Record geographical locations of detected infrastructure damage using GPS.",
    "Provide a centralized platform for reporting, monitoring, and managing infrastructure maintenance."
  ],

  solution:
    "The proposed system uses YOLOv11 for image-based infrastructure damage detection. A mobile application allows users to upload images, capture GPS coordinates, and submit damage reports. A backend service manages detection information, report records, and maintenance status.",

  features: [
    "Image-based infrastructure damage detection.",
    "Detection of potholes, road cracks, building cracks, and bridge cracks.",
    "GPS-based infrastructure damage location tracking.",
    "Damage severity and detection information.",
    "Location-based damage reporting.",
    "Infrastructure inspection history.",
    "Maintenance and repair status management.",
    "Map-based visualization using OpenStreetMap."
  ],

  screenshots: [
    {
      src: "",
      alt: "Infrastructure damage detection interface",
      caption: " AI-powered infrastructure damage detection interface."
    },
    {
      src: "",
      alt: "Infrastructure damage location map",
      caption: " Map displaying reported infrastructure damage."
    }
  ],

  challenges: [
    {
      title: "Detecting different infrastructure damage types",
      description:
        "Identifying different damage categories requires a suitable YOLOv11 model and a diverse, properly annotated dataset. Model training and evaluation are important for improving detection performance."
    },
    {
      title: "GPS-based damage reporting",
      description:
        "Associating detected damage with accurate geographical coordinates requires integrating mobile device location services with the reporting system."
    }
  ],

  implementation: [
    "YOLOv11 is selected as the object detection model for identifying infrastructure damage from uploaded images.",
    "React Native is planned for the mobile application, Flask for backend API development, and MySQL for database management.",
    "OpenStreetMap is planned for displaying reported damage locations and supporting geographical visualization."
  ],

  results: [
    "The proposed system establishes an approach for combining AI-based infrastructure damage detection with location-based reporting.",
    "The planned workflow connects damage identification, geographical information, and maintenance tracking in one platform."
  ],

  futureImprovements: [
    "Improve detection accuracy using a larger and more diverse infrastructure damage dataset.",
    "Enhance damage severity classification and reporting.",
    "Introduce advanced maintenance analytics and reporting.",
    "Improve the system based on testing and user feedback."
  ]
},

  
{
  slug: "employee-leave-management-system",
  title: "Employee Leave Management System",
  summary:
    "A full-stack web application that streamlines employee leave management by allowing employees to submit leave requests, managers to review and approve requests, and HR administrators to manage employees, departments, leave policies, and reports.",

  category: "Full-stack",
  status: "Completed",
  featured: true,

  technologies: [
    "Python",
    "Django",
    "Django REST Framework",
    "React",
    "Vite",
    "PostgreSQL",
    "JWT Authentication",
    "REST API",
    "Tailwind CSS",
    "Docker",
    "Git"
  ],

  githubUrl:
    "https://github.com/sugam-3/employee-leave-management-system",

  overview:
    "An Employee Leave Management System designed to simplify and organize the process of applying for, reviewing, approving, and tracking employee leave within an organization.",

  problem:
    "Managing employee leave manually through paper forms, emails, or spreadsheets can lead to delays, poor record keeping, approval confusion, and difficulty tracking employee leave balances.",

  objectives: [
    "Digitize and simplify employee leave application and approval processes.",
    "Provide role-based access for employees, managers, and HR administrators.",
    "Maintain organized employee leave records and improve administrative efficiency."
  ],

  solution:
    "Developed a full-stack web application using Django REST Framework, React, and PostgreSQL. The system provides separate dashboards and permissions for employees, managers, and HR administrators to manage leave-related activities.",

  features: [
    "Secure authentication and role-based access control.",
    "Employee leave application and leave balance tracking.",
    "Manager leave request review and approval workflow.",
    "HR employee and department management.",
    "Leave policies and holiday management.",
    "Notifications and leave application status tracking.",
    "Administrative dashboards and reports."
  ],

  screenshots: [
    {
      src: "",
      alt: "Employee Leave Management dashboard",
      caption: "Dashboard displaying employee leave information and summaries."
    },
    {
      src: "",
      alt: "Leave application management interface",
      caption: "Interface for submitting and managing leave applications."
    }
  ],

  challenges: [
    {
      title: "Role-based permissions",
      description:
        "Implementing different permissions for employees, managers, and HR administrators required careful backend authorization and access control."
    },
    {
      title: "Leave approval workflow",
      description:
        "Designing a reliable approval process required handling different user roles, application statuses, and restrictions on approving one's own leave."
    }
  ],

  implementation: [
    "Developed REST APIs using Django REST Framework and implemented JWT-based authentication.",
    "Built the frontend using React and Vite, with PostgreSQL for persistent data storage.",
    "Containerized the application using Docker and configured automated checks through GitHub Actions."
  ],

  results: [
    "Implemented a centralized platform for employee leave applications and administrative management.",
    "Developed role-based workflows for employees, managers, and HR administrators.",
    "Created a backend test suite containing 243 tests and a frontend test suite containing 69 tests."
  ],

  futureImprovements: [
    "Integrate email notifications for leave application updates.",
    "Add advanced leave analytics and reporting.",
    "Deploy the application to a production hosting environment."
  ]
},

  
{
  slug: "citizenship-invalid-detection",
  title: "Citizenship Card Authenticity Detection System",
  summary:
    "An AI-powered system that uses a CNN-based MobileNetV2 model to classify citizenship cards as genuine or fake. It aims to simplify document verification and assist in identifying potentially invalid citizenship cards.",

  category: "Academic",
  status: "Completed",
  featured: true,

  technologies: [
    "Python",
    "Django",
    "Django REST Framework",
    "React",
    "Vite",
    "TensorFlow",
    "MobileNetV2",
    "CNN",
    "JWT Authentication",
    "REST API"
  ],

  githubUrl:
    "https://github.com/sugam-3/Citizenship-invalid-detection",

  overview:
    "An AI-based citizenship card verification system developed to classify uploaded citizenship card images into genuine and fake categories using a convolutional neural network based on MobileNetV2.",

  problem:
    "Manual citizenship card verification can be time-consuming and may require careful inspection. Identifying potentially fake or manipulated documents consistently can also be challenging.",

  objectives: [
    "Develop an image classification model to distinguish genuine and fake citizenship cards.",
    "Apply transfer learning using the MobileNetV2 architecture.",
    "Build a web interface that allows users to upload citizenship card images and view classification results."
  ],

  solution:
    "Developed an image classification approach using a CNN-based MobileNetV2 model. Integrated the trained model into a Django backend and provided a React frontend for uploading images and displaying prediction results.",

  features: [
    "Citizenship card image upload.",
    "AI-based genuine and fake document classification.",
    "MobileNetV2-based image recognition.",
    "Prediction result display.",
    "Web-based user interface.",
    "Backend API integration."
  ],

  screenshots: [
    {
      src: "/projects/citizenship-invalid-detection/KYC verification interface.png",
      alt: "KYC verification interface",
      caption: "Interface for KYC verification."
    },
    {
      src: "/projects/citizenship-invalid-detection/KYC verification form.png",
      alt: "KYC verification form",
      caption: "Display of the model's KYC verification form."
    }
  ],

  challenges: [
    {
      title: "Image classification",
      description:
        "Training an image classification model to distinguish genuine and fake citizenship cards requires suitable image data and careful model evaluation."
    },
    {
      title: "Model integration",
      description:
        "Connecting the trained MobileNetV2 model with the Django backend required handling image uploads, preprocessing, and prediction responses."
    }
  ],

  implementation: [
    "Used MobileNetV2 with a CNN-based transfer learning approach for citizenship card image classification.",
    "Developed the backend using Django and Django REST Framework to handle image uploads and model predictions.",
    "Built a React frontend to provide an interface for submitting images and viewing classification results."
  ],

  results: [
    "Developed an AI-based approach for classifying citizenship card images into genuine and fake categories.",
    "Integrated the image classification model with a web application for user interaction."
  ],

  futureImprovements: [
    "Expand the dataset with more diverse genuine and fake citizenship card images.",
    "Improve model performance through further training and evaluation.",
    "Enhance image preprocessing and prediction result presentation.",
    "Deploy the application to make the system accessible through a public demo."
  ]
},

  
];