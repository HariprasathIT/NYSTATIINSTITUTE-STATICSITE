"use client";
import Image from "next/image";
import HEADERIT from "../app/A-COMPONENTS/header";
import Banner1 from "../../public/HEADER-CAROUSEL/landing page banner 1.png"
import Banner2 from "../../public/HEADER-CAROUSEL/landing page banner 2.jpg"
import Banner3 from "../../public/HEADER-CAROUSEL/landing page banner 3.jpg"
import Banner4 from "../../public/HEADER-CAROUSEL/landing page banner 4.png"
import Banner5 from "../../public/HEADER-CAROUSEL/landing page banner 5.jpg"
import aboutusImage from "../../public/INSTUTITEIMAGES/ABOUTUSIMG.png"
import testimg from "../../public/hero.webp"
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation } from "swiper/modules";
import icon2 from "../../public/file.svg"
import why1 from "../../public/INSTUTITEIMAGES/whychooseus.png"
import toast from 'react-hot-toast';
import emailjs from 'emailjs-com';
import { useRef } from 'react';
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import logo from "../../public/download.png";
import { useState } from "react";
import MuiCourseModal from "./COMPONENTS/modal";
import { courses } from "./COMPONENTS/carddata";
import { FormControl, InputLabel, MenuItem, Select, SelectChangeEvent } from '@mui/material';
import * as React from 'react';
import { Toaster } from 'react-hot-toast';


export default function Home() {
  return (
    <>
      <HEADERIT />
      <INSHEROSECTION />
      <INSCARDSECTION />
      <PRICINGCARDSECTION />
      <HOWITWORKSSECTION />
      <WHYCHOOSEUSSECTION />
      <REALTRAINING />
      <FAQSECTION />
      <TESTICARDSECTION />
      <PRICINGPLAN />
      <CONTACTSECTION />
      <FOOTERSECTION />
    </>
  );
}

const INSHEROSECTION = () => {
  return (
    <>
      <motion.section className="max-w-[1920px] mx-auto "
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Swiper
          modules={[Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          loop={true}
          className=" relative"
        >
          <SwiperSlide>
            <Image
              src={Banner1}
              alt="Banner Image"
              className="w-full h-auto  object-cover"
              priority
            />
          </SwiperSlide>
          <SwiperSlide>
            <Image
              src={Banner2}
              alt="Banner Image"
              className="w-full h-auto object-cover"
              priority
            />
          </SwiperSlide>
          <SwiperSlide>
            <Image
              src={Banner3}
              alt="Banner Image"
              className="w-full h-auto  object-cover"
              priority
            />
          </SwiperSlide>
          <SwiperSlide>
            <Image
              src={Banner4}
              alt="Banner Image"
              className="w-full h-auto  object-cover"
              priority
            />
          </SwiperSlide>
          <SwiperSlide>
            <Image
              src={Banner5}
              alt="Banner Image"
              className="w-full h-auto  object-cover"
              priority
            />
          </SwiperSlide>

          <style jsx global>{`
  .swiper-button-next,
  .swiper-button-prev {
    background-color: #E9B508;
    color: white;
    padding: 12px;
    border-radius: 9999px;
    width: 40px;
    height: 40px;
    top: 50%;
    transform: translateY(-50%);
  }

  .swiper-button-next::after,
  .swiper-button-prev::after {
    font-size: 16px;
    font-weight: bold;
  }

  /* Hide buttons on screens less than 768px wide (mobile view) */
  @media (max-width: 767px) {
    .swiper-button-next,
    .swiper-button-prev {
      display: none !important;
    }
  }
`}</style>

        </Swiper>
      </motion.section>
    </>
  )
}

const INSCARDSECTION = () => {
  type CourseType = typeof courses[0];

  const [open, setOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<CourseType | null>(null);
  return (
    <>
      <motion.section id="Courses" className="max-w-[1560px] px-4 sm:px-4 p-3 lg:px-4 mx-auto scroll-mt-12"
        initial={{ opacity: 0, y: 90 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="text-center my-10 md:my-15">
          <h1 className="text-3xl md:text-4xl font-bold text-[#000] dark:text-white mb-3">Course We Offer</h1>
          <p className="text-md md:text-xl text-gray-700 dark:text-gray-300 mb-8">
            Explore our latest products with stunning images and detailed descriptions.
          </p>
        </div>

        <MuiCourseModal open={open} onClose={() => setOpen(false)} course={selectedCourse} />

        {/* Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 50 + index * 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col justify-between h-full bg-[#F1F1F1] rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"
            >
              <div>
                <Image
                  className="p-4 w-full rounded-[25px]"
                  src={course.image}
                  alt={course.title}
                />
                <div className="px-5 pb-5">
                  <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                    {course.title}
                  </h5>

                  <div className="pt-3">
                    <h6 className="text-md font-semibold text-gray-900 dark:text-white">
                      <b>Duration</b>: {course.duration}
                    </h6>
                  </div>

                  <div className="pt-3">
                    <h6 className="text-md font-semibold text-gray-900 dark:text-white">
                      <b>Overview</b>: {course.overview}
                    </h6>
                  </div>
                </div>
              </div>

              {/* Footer Button */}
              <div className="mt-auto px-5 pb-5">
                <button
                  onClick={() => {
                    setSelectedCourse(course);
                    setOpen(true);
                  }}
                  className="w-full px-6 py-2 text-white bg-[#ED1C24] rounded-lg shadow-md hover:bg-[#c51219] transition-all duration-300 cursor-pointer"
                >
                  View Details
                </button>
              </div>
            </motion.div>
          ))}

        </div>

      </motion.section >
    </>
  )
}

const PRICINGCARDSECTION = () => {

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-[1560px] px-4 sm:px-4 p-3 lg:px-4 mx-auto md:mt-10">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 ">
          {/* Left side - Image */}
          <div className="md:col-span-6">
            <Image
              src={aboutusImage}
              alt="About Us"
              className="w-full rounded-lg"
            // className="w-full lg:h-[60vh] md:h-[60vh] h-[40vh] object-cover rounded-lg"
            />
          </div>

          {/* Right side - Text */}

          <motion.div className="md:col-span-6 lg:p-5 "
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h5 className=" md:text-4xl text-3xl font-bold tracking-tight text-gray-900 dark:text-white" style={{ textTransform: "uppercase", color: "#F8C723" }}>
              No Tech Background? <br />
              No Problem.
            </h5>

            <br />

            <p className="text-1xl font-normal text-[#8c8c8c] dark:text-gray-400">
              Our beginner-friendly programs help you start from scratch and grow into a skilled technician with industry-ready certification.
            </p>

            <br />

            <button className="px-6 py-2 mb-10 lg:mb-0 text-white bg-[#ED1C24] rounded-lg shadow-md hover:bg-[#ED1C24] transition-all duration-300 cursor-pointer">
              Get Started Today
            </button>

          </motion.div>
        </div>
      </motion.section>
    </>
  )
}

const TESTICARDSECTION = () => {
  return (
    <>
      <section className="bg-[#FFFCF4] scroll-mt-15" id="reviews">
        <motion.section className="text-gray-600 dark:text-gray-300 dark:bg-gray-900"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >

          <div className="max-w-[1560px] px-4 sm:px-4 p-3 lg:px-4 mx-auto md:mt-0 pb-15">

            <div className="text-center my-10 md:my-15 b-10">
              <h1 className="text-3xl md:text-4xl font-bold text-[#000] dark:text-white mb-3">What Our Students Say</h1>
              <p className="text-md md:text-xl text-gray-700 dark:text-gray-300 mb-8">
                Real Feedback from Real Learners Who <br />Trained with Us
              </p>
            </div>

            <div className="md:columns-2 lg:columns-3 gap-8 space-y-8">

              <div
                className="aspect-auto p-8 border border-gray-100 rounded-3xl bg-white dark:bg-gray-800 dark:border-gray-700 shadow-2xl shadow-gray-600/10 dark:shadow-none">
                <div className="flex gap-4">
                  <Image className="w-12 h-12 rounded-full" src={testimg} alt="user avatar" width="400" height="400" loading="lazy" />
                  <div>
                    <h6 className="text-lg font-medium text-gray-700 dark:text-white">Daniella Doe</h6>
                    <p className="text-sm text-gray-500 dark:text-gray-300">Mobile dev</p>
                  </div>
                </div>
                <p className="mt-8">Before joining, I had no experience with electronics. After completing the IoT Foundation course, I got placed as a junior technician in Chennai. The hands-on practice with NYST.ai tools helped a lot!
                </p>
              </div>

              <div
                className="aspect-auto p-8 border border-gray-100 rounded-3xl bg-white dark:bg-gray-800 dark:border-gray-700 shadow-2xl shadow-gray-600/10 dark:shadow-none">
                <div className="flex gap-4">
                  <Image className="w-12 h-12 rounded-full" src={testimg} alt="user avatar" width="200" height="200" loading="lazy" />
                  <div>
                    <h6 className="text-lg font-medium text-gray-700 dark:text-white">Jane doe</h6>
                    <p className="text-sm text-gray-500 dark:text-gray-300">Marketing</p>
                  </div>
                </div>
                <p className="mt-8"> The CCTV & Surveillance training gave me the confidence to start my own small installation service. The instructors were very knowledgeable and guided me even after the course.
                </p>
              </div>

              <div
                className="aspect-auto p-8 border border-gray-100 rounded-3xl bg-white dark:bg-gray-800 dark:border-gray-700 shadow-2xl shadow-gray-600/10 dark:shadow-none">
                <div className="flex gap-4">
                  <Image className="w-12 h-12 rounded-full" src={testimg} alt="user avatar" width="200" height="200" loading="lazy" />
                  <div>
                    <h6 className="text-lg font-medium text-gray-700 dark:text-white">Yanick Doe</h6>
                    <p className="text-sm text-gray-500 dark:text-gray-300">Developer</p>
                  </div>
                </div>
                <p className="mt-8">I was looking for a certified program that could give me real job opportunities. This institute’s course structure, certification, and post-training support were all very professional.
                </p>
              </div>

            </div>
          </div>
        </motion.section>
      </section>
    </>
  )
}

const FAQSECTION = () => {
  return (
    <>
      <motion.section className="max-w-[1560px] px-4 sm:px-4 p-3 lg:px-4 mx-auto md:my-10"
        initial={{ opacity: 0, y: 300 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >

        <div className="my-10 md:my-15">
          <h1 className="text-3xl md:text-4xl font-bold text-[#000] dark:text-white mb-3">Frequently Asked Questions</h1>
        </div>

        <div className="mx-auto mt-8 grid divide-y divide-neutral-200">
          <div className="py-5 px-5 border mb-3">
            <details className="group ">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                <span>What is the eligibility for enrolling in these programs?</span>
                <span className="transition group-open:rotate-180">
                  <ChevronDown size={24} strokeWidth={1.5} />
                </span>
              </summary>
              <p className="group-open:animate-fadeIn mt-3 text-neutral-600">
                Anyone with a basic understanding of electronics, networking, or IT can join. These programs are ideal for students, technicians, or professionals looking to upskill in IoT, CCTV, or AI-integrated technologies.
              </p>
            </details>
          </div>
          <div className="py-5 px-5 border mb-3">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                <span>Will I receive a certificate after completing the course?</span>
                <span className="transition group-open:rotate-180">
                  <ChevronDown size={24} strokeWidth={1.5} />
                </span>
              </summary>
              <p className="group-open:animate-fadeIn mt-3 text-neutral-600">
                Yes, participants will receive an industry-recognized certificate upon successful completion of the program, which can help boost career opportunities in IoT and security system domains.
              </p>
            </details>
          </div>
          <div className="py-5 px-5 border mb-3">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                <span>Are these programs hands-on or theory-based?</span>
                <span className="transition group-open:rotate-180">
                  <ChevronDown size={24} strokeWidth={1.5} />
                </span>
              </summary>
              <p className="group-open:animate-fadeIn mt-3 text-neutral-600">
                All programs include practical hands-on training with live installations, device configurations, and real-time IoT applications, along with the necessary theoretical foundation.
              </p>
            </details>
          </div>
          <div className="py-5 px-5 border mb-3">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                <span>What career opportunities can I expect after completing the training?</span>
                <span className="transition group-open:rotate-180">
                  <ChevronDown size={24} strokeWidth={1.5} />
                </span>
              </summary>
              <p className="group-open:animate-fadeIn mt-3 text-neutral-600">
                You can pursue roles such as IoT Technician, CCTV Installation Expert, Smart Home Integrator, AI+IoT Developer, or Network Security Technician, depending on the program completed.
              </p>
            </details>
          </div>
        </div>

      </motion.section>
    </>
  )
}

const HOWITWORKSSECTION = () => {

  return (
    <>
      <section className="bg-[#FFFCF4] mb-10 scroll-mt-12" id="LearningJourney">
        <motion.section className="max-w-[1560px] px-4 sm:px-4 p-3 lg:px-4 mx-auto md:mt-5"
          initial={{ opacity: 0, y: 200 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="text-center my-10 md:my-15" >
            <h1 className="text-3xl md:text-4xl font-bold text-dark dark:text-white mb-6"> How It Works (Learning Journey)</h1>
            <p className="text-md md:text-xl text-gray-700 dark:text-gray-300">
              Your Journey from Beginner to Certified Technician
            </p>
          </div>

          <div className="pb-15">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">

              <div
                className="group relative cursor-pointer overflow-hidden bg-white px-6 pt-10 pb-8 shadow-xl ring-gray-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:rounded-lg sm:px-10">
                <span
                  className="absolute top-10 z-0 h-20 w-20 rounded-full bg-[#FFE99E] transition-all duration-300 group-hover:scale-[10]"></span>
                <div className="relative z-10 mx-auto max-w-md">
                  <span
                    className="grid h-20 w-20 place-items-center rounded-full bg-[#EFB800] transition-all duration-300 group-hover:bg-[#EFB800]">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                      stroke-width="1.5" stroke="currentColor"
                      className="h-10 w-10 text-white transition-all">
                      <path stroke-linecap="round" stroke-linejoin="round"
                        d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-lg space-y-6 pt-5 font-bold text-gray-600 transition-all duration-300 group-hover:text-gray-600">
                      Choose Your Course
                    </h3>
                  </div>
                  <div
                    className="space-y-6 pt-3 text-base leading-7 text-gray-600 transition-all duration-300 group-hover:text-gray-600">
                    <p>
                      Browse our Prime or Advanced training programs and select the one that matches your career goals.
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="group relative cursor-pointer overflow-hidden bg-white px-6 pt-10 pb-8 shadow-xl ring-gray-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:rounded-lg sm:px-10">
                <span
                  className="absolute top-10 z-0 h-20 w-20 rounded-full bg-[#FFE99E] transition-all duration-300 group-hover:scale-[10]"></span>
                <div className="relative z-10 mx-auto max-w-md">
                  <span
                    className="grid h-20 w-20 place-items-center rounded-full bg-[#EFB800] transition-all duration-300 group-hover:bg-[#EFB800]">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                      stroke-width="1.5" stroke="currentColor"
                      className="h-10 w-10 text-white transition-all">
                      <path stroke-linecap="round" stroke-linejoin="round"
                        d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-lg space-y-6 pt-5 font-bold text-gray-600 transition-all duration-300 group-hover:text-gray-600">
                      Practice With Live Equipment
                    </h3>
                  </div>
                  <div
                    className="space-y-6 pt-3 text-base leading-7 text-gray-600 transition-all duration-300 group-hover:text-gray-600">
                    <p>
                      Gain hands-on experience with real tools, systems, and live installations for job-ready skills.
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="group relative cursor-pointer overflow-hidden bg-white px-6 pt-10 pb-8 shadow-xl ring-gray-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:rounded-lg sm:px-10">
                <span
                  className="absolute top-10 z-0 h-20 w-20 rounded-full bg-[#FFE99E] transition-all duration-300 group-hover:scale-[10]"></span>
                <div className="relative z-10 mx-auto max-w-md">
                  <span
                    className="grid h-20 w-20 place-items-center rounded-full bg-[#EFB800] transition-all duration-300 group-hover:bg-[#EFB800]">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                      stroke-width="1.5" stroke="currentColor"
                      className="h-10 w-10 text-white transition-all">
                      <path stroke-linecap="round" stroke-linejoin="round"
                        d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-lg space-y-6 pt-5 font-bold text-gray-600 transition-all duration-300 group-hover:text-gray-600">
                      Complete Assessments
                    </h3>
                  </div>
                  <div
                    className="space-y-6 pt-3 text-base leading-7 text-gray-600 transition-all duration-300 group-hover:text-gray-600">
                    <p>
                      Assess your skills through regular tests, evaluations, and hands-on, project-based reviews.
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="group relative cursor-pointer overflow-hidden bg-white px-6 pt-10 pb-8 shadow-xl ring-gray-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:rounded-lg sm:px-10">
                <span
                  className="absolute top-10 z-0 h-20 w-20 rounded-full bg-[#FFE99E] transition-all duration-300 group-hover:scale-[10]"></span>
                <div className="relative z-10 mx-auto max-w-md">
                  <span
                    className="grid h-20 w-20 place-items-center rounded-full bg-[#EFB800] transition-all duration-300 group-hover:bg-[#EFB800]">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                      stroke-width="1.5" stroke="currentColor"
                      className="h-10 w-10 text-white transition-all">
                      <path stroke-linecap="round" stroke-linejoin="round"
                        d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-lg space-y-6 pt-5 font-bold text-gray-600 transition-all duration-300 group-hover:text-gray-600">
                      Launch Your Career
                    </h3>
                  </div>
                  <div
                    className="space-y-6 pt-3 text-base leading-7 text-gray-600 transition-all duration-300 group-hover:text-gray-600">
                    <p>
                      Get job placement support, internships, and career guidance to enter the workforce with confidence.
                    </p>
                  </div>
                </div>
              </div>




              {/* <!-- Copy the card 3 more times -->
            <!-- Paste 3x Here -->
            <!-- You can paste the same card markup 3 more times below --> */}
            </div>
          </div>

        </motion.section>
      </section>
    </>
  )
}

const WHYCHOOSEUSSECTION = () => {
  return (
    <>
      <motion.section className="max-w-[1560px] px-4 sm:px-4 p-3 lg:px-4 mx-auto  scroll-mt-15"
        id="WhyChooseus"
        initial={{ opacity: 0, y: 300 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >

        <div className="text-center my-10 md:my-15">
          <h1 className="text-3xl md:text-4xl font-bold text-dark dark:text-white mb-6"> Why Choose Us</h1>
          <p className="text-md md:text-xl text-gray-700 dark:text-gray-300 mb-8">
            Expert-Led, Industry-Aligned, and Career-Focused
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 mt-8 mb-15">
          <div className="w-full lg:w-1/2 mt-3">

            <div className="flex flex-col items-center p-5 mb-7 bg-[#FDECB5] rounded-lg shadow-sm md:flex-row">
              <div className="flex items-center justify-center w-16 h-16 md:mb-0 bg-white rounded-xl shadow-md">
                <Image className="w-10 h-10" src={icon2} alt="Icon 1" />
              </div>
              <div className="flex flex-col justify-between p-4 leading-normal">
                <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  Govt-Affiliated Certification
                </h5>
                <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                  Earn a certificate recognized by a government body in Tamil Nadu.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center p-5 mb-7 bg-[#FBDF83] rounded-lg shadow-sm md:flex-row">
              <div className="flex items-center justify-center w-16 h-16 md:mb-0 bg-white rounded-xl shadow-md">
                <Image className="w-10 h-10" src={icon2} alt="Icon 1" />
              </div>
              <div className="flex flex-col justify-between p-4 leading-normal">
                <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  Hands-on Projects
                </h5>
                <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                  Train with NYST.ai’s IoT devices, surveillance systems, and smart tech tools.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center p-5 mb-7 bg-[#FAD252] rounded-lg shadow-sm md:flex-row">
              <div className="flex items-center justify-center w-16 h-16 md:mb-0 bg-white rounded-xl shadow-md">
                <Image className="w-10 h-10" src={icon2} alt="Icon 1" />
              </div>
              <div className="flex flex-col justify-between p-4 leading-normal">
                <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  Job & Internship Support
                </h5>
                <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                  Get career assistance with job referrals, resume building, and industry networking.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center p-5 mb-7 bg-[#F8C723] rounded-lg shadow-sm md:flex-row">
              <div className="flex items-center justify-center w-16 h-16 md:mb-0 bg-white rounded-xl shadow-md">
                <Image className="w-10 h-10" src={icon2} alt="Icon 1" />
              </div>
              <div className="flex flex-col justify-between p-4 leading-normal">
                <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  5 Carefully Crafted Programs
                </h5>
                <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                  From beginner to advanced — something for every skill level and ambition.
                </p>
              </div>
            </div>

          </div>
          <div className="w-full lg:w-1/2 lg:px-10 pt-3">
            <Image src={why1} className="" alt="Why Choose Us" />
          </div>
        </div>
      </motion.section >
    </>
  )
}

const REALTRAINING = () => {
  return (
    <>
      <section className='bgfpc'>
        <div id="orange-sectionmain">
          <h2 className="text-3xl">INNOVATIVE IDEAS THAT SHAPE THE FUTURE</h2>
          <p className="text-lg pt-5">We create smarter solutions for every challenge.</p>
          <button className="disbtn1-white mt-5">
            <a className="disbtn1-white-arrow-btn">DISCOVER MORE</a>
          </button>
        </div>
      </section>
    </>
  )
}

const CONTACTSECTION = () => {
  const form = useRef<HTMLFormElement>(null);

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.current) return;

    const loadingToast = toast.loading('Sending...');


    emailjs
      .sendForm(
        'service_ddyz6iz',
        'template_k2f07ln',
        form.current!,
        'K4BBTP9QfKYUZlCHM'
      )
      .then(
        () => {
          toast.success('Message sent successfully!', {
            id: loadingToast,
          });
          form.current?.reset();
        },
        (error) => {
          console.error(error.text);
          toast.error('Failed to send message. Please try again.', {
            id: loadingToast,
          });
        }

      );
  };

  const [course, setCourse] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setCourse(event.target.value);
  };

  return (
    <>
      <motion.section className="max-w-[1560px] px-4 sm:px-4 p-3 lg:px-4 mx-auto md:mt-10 scroll-mt-20"
        id="Contactus"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="flex flex-col lg:flex-row gap-4 mb-10">
          <div className="w-full lg:w-1/2">
            <div className="flex flex-col text-left basis-1/2">
              <p className="inline-block font-semibold text-primary mb-4">Contact us</p>
              <p className="sm:text-4xl text-3xl font-extrabold text-base-content">GET IN TOUCH</p>
            </div>

            <Toaster position="top-right" reverseOrder={false} />


            <form className="mt-10" ref={form} onSubmit={sendEmail}>

              <div className="relative z-0 w-full mb-5 group">
                <input type="text" name="name" id="floating_email" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
                <label className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Name</label>
              </div>

              <div className="grid md:grid-cols-2 md:gap-6 mt-10">
                <div className="relative z-0 w-full mb-5 group">
                  <input type="tel" name="floating_phone" id="floating_phone" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
                  <label className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Phone number (+91 81899 77700)</label>
                </div>
                <div className="relative z-0 w-full mb-5 group">
                  <input type="email" name="email" id="floating_company" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
                  <label className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">E mail</label>
                </div>
              </div>

              <div className="relative z-0 w-full mb-5 group mt-5">

                <FormControl fullWidth variant="standard">
                  <InputLabel id="course-select-label">Course</InputLabel>
                  <Select
                    labelId="course-select-label"
                    id="course-select"
                    value={course}
                    onChange={handleChange}
                    required
                  >
                    <MenuItem value="">
                      <em>None</em>
                    </MenuItem>
                    <MenuItem value="CCTV Installation">CCTV Installation</MenuItem>
                    <MenuItem value="IoT Programming">IoT Programming</MenuItem>
                    <MenuItem value="Networking Basics">Networking Basics</MenuItem>
                  </Select>
                </FormControl>

              </div>

              <div className="relative z-0 w-full mb-5 group mt-10">
                <input name="message" id="floating_email" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
                <label className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Message</label>

              </div>

              <input type="hidden" name="course" value={course} />

              <button type="submit" className="px-8 py-3 bg-[#F8C723] rounded-lg shadow-md hover:bg-[#ED1C24] transition-all duration-300 cursor-pointer mt-10" style={{ borderRadius: "30px" }}>
                Submit
              </button>

            </form>

            {/* <form ref={form} onSubmit={sendEmail} className="mx-auto space-y-4 mt-7">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="w-full border p-2 rounded"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="w-full border p-2 rounded"
              />
              <textarea
                name="message"
                placeholder="Your Message"
                required
                className="w-full h-65 border p-2 rounded"
                style={{ resize: "none" }}
              />
              <button type="submit" className="px-8 py-3 bg-[#F8C723] rounded-lg shadow-md hover:bg-[#ED1C24] transition-all duration-300 cursor-pointer" style={{ borderRadius: "30px" }}>
                Submit
              </button>
            </form> */}

          </div>
          <div className="w-full lg:w-1/2">
            <div className="w-full md:h-[550px] h-[350px] md:p-4">
              <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d18657.460532466346!2d76.933875!3d11.112773!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f692198af0c1%3A0x6c9fb0f45e707a3a!2sADHIBA%20TECHNOLOGIES%20PRIVATE%20LIMITED!5e1!3m2!1sen!2sus!4v1751367071381!5m2!1sen!2sus" width="600" height="500" loading="lazy" className="w-full h-full rounded-xl shadow-lg"></iframe>
            </div>
          </div>
        </div>
      </motion.section>
    </>
  )
}

const FOOTERSECTION = () => {
  return (
    <>
      {/* <section className="pt-16 pb-7 bg-[#FFE89D]">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-4">
          <div className="grid grid-cols-12 pb-12 border-b-1 border-[#CEA622] max-lg:gap-7">
            <div className="col-span-12 lg:col-span-7">
              <Image src={logo} alt="Logo" className="h-13 w-auto" />
            </div>
            <div className="col-span-12 lg:col-span-5 flex flex-col gap-4 ">
              <div
                className="flex items-center justify-between bg-[#fff] w-full max-w-md mx-auto lg:mr-0 rounded-full p-2.5 min-[470px]:p-1.5 pl-5 min-[470px]:pl-7 border border-gray-700 transition-all duration-300 hover:border-gray-400 focus-within:border-gray-400">
                <input type="text"
                  className="bg-transparent text-base font-normal text-[#ED1C24] placeholder:text-gray-500 focus-within:outline-0"
                  style={{ border: "none" }}
                  placeholder="Your email here..." />
                <button
                  className="py-3 px-7 hidden min-[470px]:block rounded-full bg-[#ED1C24] text-base font-semibold text-white shadow-sm shadow-transparent transition-all duration-500 focus-within:outline-0 hover:bg-[#ED1C2490] focus-within:bg-[#ED1C24] cursor-pointer">Submit</button>
              </div>
              <button
                className="py-3 px-7 min-[470px]:hidden rounded-full bg-[#ED1C24] text-base font-semibold text-white shadow-sm shadow-transparent transition-all duration-500 focus-within:outline-0 hover:bg-violet-700 focus-within:bg-violet-700 ">Submit</button>
            </div>
          </div>
          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-y-8 py-14 max-w-[1400px] mx-auto">

            <div className="">
              <h6 className="text-xl font-bold mb-7">Company</h6>
              <ul className="flex flex-col gap-6">
                <li><a href="javascript:;"
                  className="text-lg font-normal text-dark transition-all duration-300 hover:text-[#ED1C24] focus-within:outline-0 focus-within:text-[#ED1C24]">About Us</a>
                </li>
                <li><a href="javascript:;"
                  className="text-lg font-normal text-dark transition-all duration-300 hover:text-[#ED1C24] focus-within:outline-0 focus-within:text-[#ED1C24]">Career</a>
                </li>
                <li><a href="javascript:;"
                  className="text-lg font-normal text-dark transition-all duration-300 hover:text-[#ED1C24] focus-within:outline-0 focus-within:text-[#ED1C24]">Compliance</a>
                </li>
                <li><a href="javascript:;"
                  className="text-lg font-normal text-dark transition-all duration-300 hover:text-[#ED1C24] focus-within:outline-0 focus-within:text-[#ED1C24]">Quality Policy</a>
                </li>
              </ul>
            </div>

            <div className="">
              <h6 className="text-xl font-bold mb-7">Support</h6>
              <ul className="flex flex-col gap-6">
                <li><a href="javascript:;"
                  className="text-lg font-normal text-dark transition-all duration-300 hover:text-[#ED1C24] focus-within:outline-0 focus-within:text-[#ED1C24]">Contact Us</a>
                </li>
                <li><a href="javascript:;"
                  className="text-lg font-normal text-dark transition-all duration-300 hover:text-[#ED1C24] focus-within:outline-0 focus-within:text-[#ED1C24]">Submit a Ticket</a>
                </li>
                <li><a href="javascript:;"
                  className="text-lg font-normal text-dark transition-all duration-300 hover:text-[#ED1C24] focus-within:outline-0 focus-within:text-[#ED1C24]">FAQ & Help</a>
                </li>
                <li><a href="javascript:;"
                  className="text-lg font-normal text-dark transition-all duration-300 hover:text-[#ED1C24] focus-within:outline-0 focus-within:text-[#ED1C24]">Consultations</a>
                </li>
              </ul>
            </div>

            <div className="">
              <h6 className="text-xl font-bold mb-7">Solutions</h6>
              <ul className="flex flex-col gap-6">
                <li><a href="javascript:;"
                  className="text-lg font-normal text-dark transition-all duration-300 hover:text-[#ED1C24] focus-within:outline-0 focus-within:text-[#ED1C24]">Residential</a>
                </li>
                <li><a href="javascript:;"
                  className="text-lg font-normal text-dark transition-all duration-300 hover:text-[#ED1C24] focus-within:outline-0 focus-within:text-[#ED1C24]">Industrial & Warehouse</a>
                </li>
                <li><a href="javascript:;"
                  className="text-lg font-normal text-dark transition-all duration-300 hover:text-[#ED1C24] focus-within:outline-0 focus-within:text-[#ED1C24]">Education</a>
                </li>
                <li><a href="javascript:;"
                  className="text-lg font-normal text-dark transition-all duration-300 hover:text-[#ED1C24] focus-within:outline-0 focus-within:text-[#ED1C24]">Health Care</a>
                </li>
              </ul>
            </div>

            <div>
              <h6 className="text-xl font-bold mb-7">Join Us</h6>
              <ul className="flex flex-col sm:flex-row sm:items-center sm:gap-6 gap-4">
                {[Facebook, Twitter, Instagram].map((Icon, idx) => (
                  <li key={idx}>
                    <a
                      href="#"
                      className="w-[50px] h-[50px] flex items-center justify-center rounded-full bg-yellow-400 text-black hover:bg-red-500 hover:text-white transition-colors duration-300"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>
          <div className="pt-7 flex flex-col min-[500px]:flex-row items-center justify-between border-t-1 border-[#CEA622]">
            <div> <p className="text-base font-normal text-dark">©<a href="https://pagedone.io/">Nystai</a>2023, All rights reserved.</p></div>
            <div className="hidden lg:flex lg:gap-x-8" style={{ textTransform: "uppercase" }}>
              <a href="#GetinTouch" className="text-[16px] font-semibold">Courses</a>
              <a href="#Whyus" className="text-[16px] font-semibold">Certifications</a>
              <a href="#OurService" className="text-[16px] font-semibold">Learning</a>
              <a href="#Knowus" className="text-[16px] font-semibold">About</a>
            </div>

          </div>
        </div>
      </section> */}

      <section className="pt-16 px-2">
        <div className="mx-auto max-w-full px-4 lg:px-12 p-12 rounded-2xl bg-neutral-100">
          <div
            className="flex flex-col min-[830px]:flex-row items-center justify-between gap-6 pb-10 border-b-2 border-gray-200">
            <a href="#" >
              <Image src={logo} alt="Logo" className="h-10 w-auto" />
            </a>
            <ul className="flex flex-col sm:flex-row items-center gap-5 sm:gap-12">
              <li><a href="#Courses"
                className="text-lg font-normal text-gray-800 transition-all duration-300 hover:text-[#ED1C24]">Courses</a>
              </li>
              <li><a href="#LearningJourney"
                className="text-lg font-normal text-gray-800 transition-all duration-300 hover:text-[#ED1C24]">Learning Journey</a>
              </li>
              <li><a href="#WhyChooseus"
                className="text-lg font-normal text-gray-800 transition-all duration-300 hover:text-[#ED1C24]">Why Choose us</a>
              </li>
              <li><a href="#reviews"
                className="text-lg font-normal text-gray-800 transition-all duration-300 hover:text-[#ED1C24]">Testimonials</a>
              </li>
            </ul>
          </div>
          <div className="pt-7 flex flex-col min-[520px]:flex-row items-center justify-between gap-6">
            <ul className="flex items-center gap-9">
              <li className="text-sm text-center md:text-left font-normal text-gray-500 transition-all duration-300">
                Copyright © 2025 All Rights Reserved by ADHIBA TECHNOLOGIES PRIVATE LIMITED
              </li>
            </ul>
            <div className="flex items-center gap-4">
              <a href="javascript:;"
                className="border border-gray-300 p-2 rounded-full aspect-square text-gray-700 transition-all duration-500 hover:text-[#ED1C24] hover:border-[#ED1C24] focus-within:outline-0 focus-within:text-[#ED1C24] focus-within:border-[#ED1C24]">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M11.3214 8.93666L16.4919 3.05566H15.2667L10.7772 8.16205L7.1914 3.05566H3.05566L8.47803 10.7774L3.05566 16.9446H4.28097L9.022 11.552L12.8088 16.9446H16.9446L11.3211 8.93666H11.3214ZM9.64322 10.8455L9.09382 10.0765L4.72246 3.95821H6.60445L10.1322 8.8959L10.6816 9.66481L15.2672 16.083H13.3852L9.64322 10.8458V10.8455Z"
                    fill="currentColor" />
                </svg>
              </a>
              <a href="javascript:;"
                className="border border-gray-300 p-2 rounded-full aspect-square text-gray-700 transition-all duration-500 hover:text-[#ED1C24] hover:border-[#ED1C24] focus-within:outline-0 focus-within:text-[#ED1C24] focus-within:border-[#ED1C24]">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M7.7117 9.93956C7.7117 8.66117 8.76298 7.62456 10.0601 7.62456C11.3573 7.62456 12.4092 8.66117 12.4092 9.93956C12.4092 11.218 11.3573 12.2546 10.0601 12.2546C8.76298 12.2546 7.7117 11.218 7.7117 9.93956ZM6.44187 9.93956C6.44187 11.909 8.06177 13.5055 10.0601 13.5055C12.0585 13.5055 13.6784 11.909 13.6784 9.93956C13.6784 7.97012 12.0585 6.37367 10.0601 6.37367C8.06177 6.37367 6.44187 7.97012 6.44187 9.93956ZM12.9761 6.23228C12.976 6.3971 13.0256 6.55824 13.1184 6.69532C13.2113 6.83239 13.3433 6.93926 13.4978 7.00239C13.6523 7.06552 13.8223 7.08209 13.9863 7.05C14.1503 7.01791 14.301 6.93861 14.4193 6.82211C14.5377 6.70561 14.6182 6.55716 14.6509 6.39552C14.6836 6.23388 14.667 6.06632 14.603 5.91402C14.5391 5.76173 14.4307 5.63153 14.2917 5.53991C14.1527 5.44829 13.9893 5.39935 13.822 5.39928H13.8217C13.5975 5.39939 13.3825 5.48717 13.224 5.64336C13.0654 5.79954 12.9763 6.01136 12.9761 6.23228ZM7.21337 15.5922C6.52637 15.5613 6.15296 15.4486 5.90481 15.3533C5.57583 15.2271 5.3411 15.0767 5.0943 14.8338C4.8475 14.591 4.69474 14.3598 4.56722 14.0356C4.47049 13.7912 4.35605 13.4231 4.32482 12.746C4.29066 12.014 4.28384 11.7941 4.28384 9.93962C4.28384 8.08512 4.29123 7.86584 4.32482 7.13323C4.35611 6.45617 4.47139 6.08878 4.56722 5.84362C4.6953 5.51939 4.84784 5.28806 5.0943 5.04484C5.34076 4.80162 5.57526 4.65106 5.90481 4.5254C6.15285 4.43006 6.52637 4.31728 7.21337 4.28651C7.95613 4.25284 8.17925 4.24612 10.0601 4.24612C11.9411 4.24612 12.1644 4.25339 12.9078 4.28651C13.5948 4.31734 13.9676 4.43095 14.2163 4.5254C14.5453 4.65106 14.7801 4.80195 15.0268 5.04484C15.2736 5.28773 15.4258 5.51939 15.5539 5.84362C15.6507 6.08806 15.7651 6.45617 15.7963 7.13323C15.8305 7.86584 15.8373 8.08512 15.8373 9.93962C15.8373 11.7941 15.8305 12.0134 15.7963 12.746C15.765 13.4231 15.65 13.7911 15.5539 14.0356C15.4258 14.3598 15.2733 14.5912 15.0268 14.8338C14.7804 15.0765 14.5453 15.2271 14.2163 15.3533C13.9683 15.4486 13.5948 15.5614 12.9078 15.5922C12.165 15.6258 11.9419 15.6326 10.0601 15.6326C8.1784 15.6326 7.9559 15.6258 7.21337 15.5922ZM7.15503 3.03717C6.40489 3.07084 5.8923 3.18806 5.44465 3.35973C4.98105 3.53701 4.58859 3.77484 4.19641 4.16073C3.80423 4.54662 3.56352 4.93401 3.38364 5.39089C3.20945 5.83234 3.09051 6.33723 3.05635 7.07651C3.02162 7.81695 3.01367 8.05367 3.01367 9.93956C3.01367 11.8255 3.02162 12.0622 3.05635 12.8026C3.09051 13.542 3.20945 14.0468 3.38364 14.4882C3.56352 14.9448 3.80429 15.3327 4.19641 15.7184C4.58853 16.1041 4.98105 16.3416 5.44465 16.5194C5.89314 16.6911 6.40489 16.8083 7.15503 16.842C7.90675 16.8756 8.14655 16.884 10.0601 16.884C11.9737 16.884 12.2139 16.8762 12.9653 16.842C13.7155 16.8083 14.2277 16.6911 14.6756 16.5194C15.139 16.3416 15.5317 16.1043 15.9239 15.7184C16.3161 15.3325 16.5563 14.9448 16.7367 14.4882C16.9108 14.0468 17.0304 13.5419 17.064 12.8026C17.0981 12.0616 17.1061 11.8255 17.1061 9.93956C17.1061 8.05367 17.0981 7.81695 17.064 7.07651C17.0298 6.33717 16.9108 5.83206 16.7367 5.39089C16.5563 4.93428 16.3154 4.54723 15.9239 4.16073C15.5323 3.77423 15.139 3.53701 14.6762 3.35973C14.2277 3.18806 13.7154 3.07028 12.9658 3.03717C12.2145 3.00351 11.9743 2.99512 10.0607 2.99512C8.14712 2.99512 7.90675 3.00295 7.15503 3.03717Z"
                    fill="currentColor" />
                </svg>
              </a>
              <a href="javascript:;"
                className="border border-gray-300 p-2 rounded-full aspect-square text-gray-700 transition-all duration-500 hover:text-[#ED1C24] hover:border-[#ED1C24] focus-within:outline-0 focus-within:text-[#ED1C24] focus-within:border-[#ED1C24]">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M6.87818 15.5556V7.87128H4.31767V15.5556H6.87845H6.87818ZM5.59846 6.82229C6.49118 6.82229 7.04695 6.23223 7.04695 5.49481C7.03024 4.74059 6.49118 4.16699 5.61544 4.16699C4.7391 4.16699 4.16675 4.74059 4.16675 5.49474C4.16675 6.23216 4.72232 6.82223 5.58168 6.82223H5.59826L5.59846 6.82229ZM8.29546 15.5556H10.8558V11.2648C10.8558 11.0354 10.8725 10.8055 10.9401 10.6417C11.1251 10.1826 11.5464 9.70742 12.2539 9.70742C13.1802 9.70742 13.551 10.412 13.551 11.4451V15.5556H16.1112V11.1497C16.1112 8.78945 14.8482 7.69112 13.1636 7.69112C11.7825 7.69112 11.1759 8.46114 10.8389 8.9856H10.856V7.87154H8.29559C8.32901 8.59243 8.29539 15.5559 8.29539 15.5559L8.29546 15.5556Z"
                    fill="currentColor" />
                </svg>
              </a>
              <a href="javascript:;"
                className="border border-gray-300 p-2 rounded-full aspect-square text-gray-700 transition-all duration-500 hover:text-[#ED1C24] hover:border-[#ED1C24] focus-within:outline-0 focus-within:text-[#ED1C24] focus-within:border-[#ED1C24]">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path fill-rule="evenodd" clip-rule="evenodd"
                    d="M15.9329 5.13919C16.5667 5.31036 17.0648 5.80978 17.2332 6.44286C17.5396 7.59178 17.5396 9.99044 17.5396 9.99044C17.5396 9.99044 17.5396 12.3891 17.2332 13.538C17.0625 14.1734 16.5643 14.6729 15.9329 14.8417C14.7869 15.1489 10.1889 15.1489 10.1889 15.1489C10.1889 15.1489 5.5932 15.1489 4.44487 14.8417C3.81106 14.6705 3.3129 14.1711 3.14451 13.538C2.83813 12.3891 2.83813 9.99044 2.83813 9.99044C2.83813 9.99044 2.83813 7.59178 3.14451 6.44286C3.31524 5.80744 3.8134 5.30801 4.44487 5.13919C5.5932 4.83203 10.1889 4.83203 10.1889 4.83203C10.1889 4.83203 14.7869 4.83203 15.9329 5.13919ZM12.5393 9.99044L8.72007 12.2015V7.77936L12.5393 9.99044Z"
                    fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

    </>
  )
}

const PRICINGPLAN = () => {

  return (
    <>
      <motion.section className="bg-white dark:bg-gray-800 mx-auto pb-15" id="pricing"
        initial={{ opacity: 0, y: 300 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >

        <div className="text-center my-10 md:my-15">
          <h1 className="text-3xl md:text-4xl font-bold text-dark dark:text-white mb-6">Pricing Plan</h1>
          <p className="text-md md:text-xl text-gray-700 dark:text-gray-300 mb-8">
            Expert-Led, Industry-Aligned, and Career-Focused
          </p>
        </div>

        <div className="relative z-10 mx-auto max-w-[1560px] px-4 sm:px-4 p-3 lg:px-3">
          <div className="mx-auto grid max-w-md grid-cols-1 gap-8 lg:max-w-[1560px] lg:grid-cols-4 lg:gap-4">
            <div className="flex flex-col rounded-3xl bg-white dark:bg-gray-900 shadow-xl ring-1 ring-black/10">
              <div className="p-8 sm:p-10">
                <div className="flex">
                  <h3 className="text-lg font-semibold leading-8 tracking-tight text-[#ED1C24] dark:text-teal-400" id="tier-basic">IoT Foundation</h3>
                  <div className="items-center ml-2"></div>
                </div>
                <div className="mt-4 flex items-baseline text-5xl tracking-tight text-gray-900 dark:text-gray-200 font-semibold">
                  ₹12,000<span className="text-lg font-semibold leading-8 tracking-normal text-gray-500 dark:text-gray-400">/year</span></div>
                <p className="mt-6 text-base leading-7 text-gray-600 dark:text-gray-300">Great for getting started. Sign your first two documents
                  for free.</p>
              </div>
              <div className="flex flex-1 flex-col p-2">
                <div className="flex flex-1 flex-col justify-between rounded-2xl bg-gray-50 dark:bg-gray-700 p-6 sm:p-8">
                  <ul role="list" className="space-y-6">
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">Introduction to IoT</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">Hands-On Device Setup</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">Certification by Govt-Affiliated Body</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">Study Materials & Practical Kits</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">Instructor Support</p>
                    </li>
                  </ul>
                  <div className="mt-8"><a
                    className="inline-block w-full rounded-lg bg-[#ED1C24] dark:bg-teal-400 px-4 py-2.5 text-center text-sm font-semibold leading-5 text-white shadow-md hover:bg-[#F8C723] dark:hover:bg-teal-500 cursor-pointer"
                    aria-describedby="tier-basic">Get started today</a></div>
                </div>
              </div>
            </div>
            <div className="flex flex-col rounded-3xl bg-white dark:bg-gray-900 shadow-xl ring-1 ring-black/10">
              <div className="p-8 sm:p-10">
                <div className="flex">
                  <h3 className="text-lg font-semibold leading-8 tracking-tight text-[#ED1C24] dark:text-teal-400" id="tier-plus">CCTV &
                    Surveillance
                    Systems
                  </h3>
                </div>
                <div className="mt-4 flex items-baseline text-5xl tracking-tight text-gray-900 dark:text-gray-200 font-semibold">
                  ₹15,000<span className="text-lg font-semibold leading-8 tracking-normal text-gray-500 dark:text-gray-400">/month</span></div>
                <p className="mt-6 text-base leading-7 text-gray-600 dark:text-gray-300">Need higher quotas? Upgrade and sign up to 10 documents.
                </p>
              </div>
              <div className="flex flex-1 flex-col p-2">
                <div className="flex flex-1 flex-col justify-between rounded-2xl bg-gray-50 dark:bg-gray-700 p-6 sm:p-8">
                  <ul role="list" className="space-y-6">
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">Camera Types & Installation</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">DVR/NVR Setup</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">Cabling & Network Config</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">Certification + Tools Access</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">Live Demo Projects</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">Simple Tax Preparation</p>
                    </li>
                  </ul>
                  <div className="mt-8"><a
                    className="inline-block w-full rounded-lg bg-[#ED1C24] dark:bg-teal-400 px-4 py-2.5 text-center text-sm font-semibold leading-5 text-white shadow-md hover:bg-[#F8C723] dark:hover:bg-teal-500 cursor-pointer"
                    aria-describedby="tier-plus">Get started today</a></div>
                </div>
              </div>
            </div>
            <div className="flex flex-col rounded-3xl bg-white dark:bg-gray-900 shadow-xl ring-1 ring-black/10">
              <div className="p-8 sm:p-10">
                <div className="flex">
                  <h3 className="text-lg font-semibold leading-8 tracking-tight text-[#ED1C24] dark:text-teal-400" id="tier-custom">Service &
                    Maintenance</h3>
                  <div className="items-center ml-2"></div>
                </div>
                <div className="mt-4 flex items-baseline text-5xl tracking-tight text-gray-900 dark:text-gray-200 font-semibold">₹18,500<span className="text-lg font-semibold leading-8 tracking-normal text-gray-500 dark:text-gray-400">/month</span></div>
                <p className="mt-6 text-base leading-7 text-gray-600 dark:text-gray-300">Are you a business looking for higher quotas or custom
                  features? We can work with you to develop a solution.</p>
              </div>
              <div className="flex flex-1 flex-col p-2">
                <div className="flex flex-1 flex-col justify-between rounded-2xl bg-gray-50 dark:bg-gray-700 p-6 sm:p-8">
                  <ul role="list" className="space-y-6">
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">System Troubleshooting</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">Wiring Techniques</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">Power Supply Systems</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">Safety & Compliance</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">Real Equipment Practice</p>
                    </li>
                  </ul>
                  <div className="mt-8"><a
                    className="inline-block w-full rounded-lg bg-[#ED1C24] dark:bg-teal-400 px-4 py-2.5 text-center text-sm font-semibold leading-5 text-white shadow-md hover:bg-[#F8C723] dark:hover:bg-teal-500 cursor-pointer"
                    aria-describedby="tier-custom">Contact us</a></div>
                </div>
              </div>
            </div>
            <div className="flex flex-col rounded-3xl bg-white dark:bg-gray-900 shadow-xl ring-1 ring-black/10">
              <div className="p-8 sm:p-10">
                <div className="flex">
                  <h3 className="text-lg font-semibold leading-8 tracking-tight text-[#ED1C24] dark:text-teal-400" id="tier-custom">Integrated IoT +
                    AI (Advanced)</h3>
                  <div className="items-center ml-2"></div>
                </div>
                <div className="mt-4 flex items-baseline text-5xl tracking-tight text-gray-900 dark:text-gray-200 font-semibold">₹25,500<span className="text-lg font-semibold leading-8 tracking-normal text-gray-500 dark:text-gray-400">/month</span></div>
                <p className="mt-6 text-base leading-7 text-gray-600 dark:text-gray-300">Are you a business looking for higher quotas or custom
                  features? We can work with you to develop a solution.</p>
              </div>
              <div className="flex flex-1 flex-col p-2">
                <div className="flex flex-1 flex-col justify-between rounded-2xl bg-gray-50 dark:bg-gray-700 p-6 sm:p-8">
                  <ul role="list" className="space-y-6">
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">Advanced IoT Device Management</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">NYSTAI API & Cloud Integration</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">Custom Dashboard Setup</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">Real-Time Data Applications</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">Career/Project Guidance</p>
                    </li>
                    <li className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" aria-hidden="true" className="h-6 w-6 text-[#F8C723] dark:text-teal-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path>
                        </svg>
                      </div>
                      <p className="ml-3 text-sm leading-6 text-gray-600 dark:text-gray-300">Custom Classes</p>
                    </li>
                  </ul>
                  <div className="mt-8"><a
                    className="inline-block w-full rounded-lg bg-[#ED1C24] dark:bg-teal-400 px-4 py-2.5 text-center text-sm font-semibold leading-5 text-white shadow-md hover:bg-[#F8C723] dark:hover:bg-teal-500 cursor-pointer"
                    aria-describedby="tier-custom">Contact us</a></div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </motion.section>


    </>
  )
}



