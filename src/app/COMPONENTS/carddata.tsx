// data/courseData.ts

import classImage1 from "../../../public/INSTUTITEIMAGES/COURSECARDIMAGES/Image-Box-1.png"
import classImage2 from "../../../public/INSTUTITEIMAGES/COURSECARDIMAGES/Image-Box-2.png"
import classImage3 from "../../../public/INSTUTITEIMAGES/COURSECARDIMAGES/Image-Box-3.png"
import classImage4 from "../../../public/INSTUTITEIMAGES/COURSECARDIMAGES/Image-Box.png"

export const courses = [
    {
        id: 1,
        title: "IOT FOUNDATION PROGRAMME",
        image: classImage1,
        duration: "7 Months",
        overview: "Understand IoT principles, device communication, & sensor integration. Ideal for beginners.",
        modules: [
            "Introduction to IoT & its applications",
            "Microcontrollers and Arduino Basics",
            "Sensor Interfacing and Data Collection",
            "Wireless Communication (Wi-Fi, Bluetooth, LoRa)",
            "Cloud Platforms and IoT Dashboards"
        ],
        skills: [
            "IoT Architecture and Protocols",
            "Embedded C and Arduino Programming",
            "Sensor Network Design",
            "Cloud Integration (ThingSpeak/Firebase)",
            "Real-world IoT Applications"
        ],
        audience: "Students, electronics hobbyists, and professionals interested in IoT.",
        certificate: "Industry-recognized certificate on completion."
    },
    {
        id: 2,
        title: "CCTV & SURVEILLANCE SYSTEM TRAINING",
        image: classImage2,
        duration: "10 Days",
        overview: "Learn camera types, DVR/NVR setup, wiring, and remote monitoring.",
        modules: [
            "Camera Technologies",
            "DVR/NVR Configuration",
            "Video Cable & Connectors",
            "Mobile Monitoring Setup",
            "Installation Techniques"
        ],
        skills: [
            "Analog & IP Camera Handling",
            "Network Configuration",
            "Maintenance & Troubleshooting",
            "Surveillance Planning"
        ],
        audience: "Beginners, technicians, and security system learners.",
        certificate: "Certificate of Proficiency in Surveillance Systems."
    },
    {
        id: 3,
        title: "INSTALLATION & MAINTENANCE PROGRAM",
        image: classImage3,
        duration: "20 Days",
        overview: "Hands-on training for system setup, troubleshooting, and service protocols.",
        modules: [
            "Hardware Tools & Safety",
            "Installation Workflow",
            "Cable Laying & Termination",
            "Power Supply Setup",
            "Post-installation Testing"
        ],
        skills: [
            "Wiring Layout Planning",
            "Device Calibration",
            "Fault Diagnosis",
            "Repair and Maintenance"
        ],
        audience: "Technicians and field service beginners.",
        certificate: "Installation & Maintenance Certification."
    },
    {
        id: 4,
        title: "INTEGRATED IOT WITH AI & CLOUD",
        image: classImage4,
        duration: "7 Months",
        overview: "Advanced IoT with NYST.ai APIs, cloud, and AI logic implementation.",
        modules: [
            "IoT System Design",
            "Python for AI Logic",
            "Cloud Deployment (AWS/Firebase)",
            "API Integration",
            "Project: Smart AI Device"
        ],
        skills: [
            "Full Stack IoT Dev",
            "Cloud Computing",
            "AI Sensor Response",
            "API-based Automation"
        ],
        audience: "Advanced learners in IoT & AI.",
        certificate: "Certified IoT + AI Professional."
    }
];
