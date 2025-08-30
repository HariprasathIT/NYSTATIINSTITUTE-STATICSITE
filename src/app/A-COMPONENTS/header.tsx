'use client';
import { useEffect, useState } from 'react';
import { Dialog, DialogPanel } from '@headlessui/react';
import { Bars3Icon, XMarkIcon, MoonIcon, SunIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import logo from "../../../public/download.png"; // Adjust the path to your logo image
import { motion } from "framer-motion";
export default function HEADERIT() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const dark = localStorage.getItem('theme') === 'dark' || (
      !localStorage.getItem('theme') &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    );
    setIsDarkMode(dark);
    document.documentElement.classList.toggle('dark', dark);
  }, []);

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    document.documentElement.classList.toggle('dark', newMode);
    localStorage.setItem('theme', newMode ? 'dark' : 'light');
  };

  return (
    <>
      <motion.header className="sticky top-0 py-1 z-50 bg-[#F5F5F5] text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300"
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <nav

          aria-label="Global"
          className="mx-auto flex max-w-[1560px] items-center justify-between p-3 lg:px-4"
        >
          {/* Logo area */}
          <div className="flex lg:flex-1">
            <a href="#" >
              <Image src={logo} alt="Logo" className="h-8 w-auto" />
            </a>

          </div>

          {/* Mobile menu toggle */}
          <div className="flex lg:hidden">
            <button
              onClick={toggleTheme}
              className="flex items-center gap-2 px-3 py-2 font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg"
            >
              {isDarkMode ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700 dark:text-white"
            >
              <Bars3Icon className="size-6" />
            </button>
          </div>

          {/* Navbar */}
          <div className="hidden lg:flex lg:gap-x-12 uppercase">
            <a href="#Courses" className="text-[16px] font-semibold">Courses</a>
            <a href="#LearningJourney" className="text-[16px] font-semibold">Learning Journey</a>
            <a href="#WhyChooseus" className="text-[16px] font-semibold">Why Choose us</a>
            <a href="#reviews" className="text-[16px] font-semibold">Testimonials</a>
          </div>

          {/* Theme toggle and login */}
          <div className="hidden lg:flex lg:flex-1 lg:justify-end items-center gap-4">
            <button
              onClick={toggleTheme}
              className="text-gray-900 dark:text-white p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              aria-label="Toggle theme"
            >
              {isDarkMode ? (
                <SunIcon className="h-4 w-4" />
              ) : (
                <MoonIcon className="h-4 w-4" />
              )}
            </button>
            <a href="#Contactus" className="text-sm font-semibold">
              CONTACT
            </a>
          </div>
        </nav>

        {/* Mobile menu (Dialog) */}
        <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
          <div className="fixed inset-0 z-10" />
          <DialogPanel className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white dark:bg-gray-900 px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 dark:ring-gray-700">
            <div className="flex items-center justify-between">
              <a href="#" className="-m-1.5 p-1.5">LOGO</a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="-m-2.5 rounded-md p-2.5 text-gray-700 dark:text-gray-300"
              >
                <XMarkIcon className="size-6" />
              </button>
            </div>

            {/* Mobile nav links */}
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-gray-500/10 dark:divide-gray-700">
                <div className="space-y-2 py-6">
                  <a
                    href="#Courses"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg"
                  >
                    Courses
                  </a>
                  <a
                    href="#LearningJourney"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg"
                  >
                    Learning Journey
                  </a>
                  <a
                    href="#WhyChooseus"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg"
                  >
                    Why Choose us
                  </a>
                  <a
                    href="#reviews"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg"
                  >
                    Testimonials
                  </a>
                  <a
                    href="#Contactus"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg"
                  >
                   Contact Us
                  </a>

                </div>
              </div>
            </div>
          </DialogPanel>
        </Dialog>
      </motion.header>
    </>
  );
}
