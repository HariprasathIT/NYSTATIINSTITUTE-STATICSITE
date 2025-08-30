// components/MuiCourseModal.tsx

import * as React from "react";
import { Box, Typography, Modal, IconButton } from "@mui/material";
import { X } from "lucide-react";
import Image from "next/image";
import { StaticImageData } from 'next/image';


interface Course {
    id: number;
    title: string;
    image: StaticImageData; 
    duration: string;
    overview: string;
    modules: string[];
    skills: string[];
    audience: string;
    certificate: string;
}

interface MuiCourseModalProps {
    open: boolean;
    onClose: () => void;
    course: Course | null;
}

const style = {
    position: "absolute" as const,
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "100%",
    maxWidth: 1400,
    maxHeight: "90vh",
    overflowY: "auto",
    bgcolor: "background.paper",
    borderRadius: "10px",
    p: 3,
};

const MuiCourseModal: React.FC<MuiCourseModalProps> = ({ open, onClose, course }) => {
    if (!course) return null;

    return (
        <Modal open={open} onClose={onClose}>
            <Box sx={style}>
                <IconButton
                    onClick={onClose}
                    sx={{
                        position: "fixed",
                        top: 16,
                        right: 16,
                        zIndex: 20,
                        bgcolor: "#ED1C24",
                        color: "#fff",
                        borderRadius: "5px",
                        "&:hover": {
                            bgcolor: "#F8C723",
                        },
                    }}
                >
                    <X size={15} />
                </IconButton>

                <div className="flex flex-col md:flex-row gap-6">
                    {/* Left Side – Image and Basic Info */}
                    <div className="w-full md:w-1/2">
                        <Image
                            src={course.image}
                            alt={course.title}
                            className="w-full h-[50vh] object-cover"
                            style={{ borderRadius: "15px" }}
                        />
                        <Typography variant="h5" fontWeight="bold" gutterBottom mt={3}>
                            {course.title}
                        </Typography>

                        <Typography variant="body1" gutterBottom>
                            <strong>Duration:</strong> {course.duration}
                        </Typography>

                        <Typography variant="body1" gutterBottom>
                            <strong>Objective:</strong> {course.overview}
                        </Typography>
                    </div>

                    {/* Right Side – Modules, Skills, Audience, Certificate */}
                    <div className="w-full md:w-1/2 overflow-y-auto">
                        <Typography variant="h6" fontWeight="bold">
                            Course Modules:
                        </Typography>
                        <ul className="list-disc pl-5 text-sm">
                            {course.modules.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>

                        <Typography variant="h6" fontWeight="bold" mt={3}>
                            Skills You Will Gain:
                        </Typography>
                        <ul className="list-disc pl-5 text-sm">
                            {course.skills.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>

                        <Typography variant="h6" fontWeight="bold" mt={3}>
                            Who Should Attend:
                        </Typography>
                        <Typography variant="body2">{course.audience}</Typography>

                        <Typography variant="h6" fontWeight="bold" mt={3}>
                            Certification:
                        </Typography>
                        <Typography variant="body2">{course.certificate}</Typography>
                    </div>
                </div>
            </Box>
        </Modal>
    );
};

export default MuiCourseModal;
