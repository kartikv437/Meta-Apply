"use client";

import { Box } from "@mui/material";
import { useState, useEffect, useRef } from "react";

import StepOne from "./StepOne";
import StepTwo from "./StepTwo";
import StepThree from "./StepThree";

type DegreeType = "Diploma" | "Bachelor's" | "Master's" | "PHD" | "Medical";

export default function StepperFormol() {
  const [step, setStep] = useState(1);
  const [selectedDegree, setSelectedDegree] = useState<DegreeType | null>(null);
  const [showMessage, setShowMessage] = useState(false);

  const [openDropdown, setOpenDropdown] = useState(false);
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);

  const [openCountryDropdown, setOpenCountryDropdown] = useState(false);
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const countryDropdownRef = useRef<HTMLDivElement>(null);

  const degrees: DegreeType[] = ["Diploma", "Bachelor's", "Master's", "PHD", "Medical"];
  const formRef = useRef<HTMLDivElement>(null);

  const coursesByDegree: Record<DegreeType, string[]> = {
  Diploma: ["PG Diploma", "UG Diploma"],

  "Bachelor's": [
    "Bachelor of Science",
    "Bachelor of Arts",
    "Bachelor of Law (LLB)",
    "Bachelor of Business",
    "Bachelor of Engineering",
    "Bachelor of Management",
    "Bachelor of Business Administration",
    "Bachelor of Commerce",
    "Bachelor of Veterinary",
    "Bachelor of Computer Science",
    "Bachelor of Music",
    "Bachelor of Education",
    "Bachelor of Criminology",
    "Bachelor of Construction",
    "Bachelor of Media",
    "Bachelor of Nursing",
    "Bachelor of Social Work",
    "Bachelor of Accounting",
    "Bachelor of Sports",
    "Bachelor of Information Technology",
    "Bachelor of Architecture",
    "Bachelor of Accounting and Finance",
    "Bachelor of Arts/Bachelor of Science",
    "Bachelor of Public Health",
    "Bachelor of Agriculture",
    "Bachelor of Design",
    "Bachelor of Communication",
    "Master of Physiotherapy",
    "Bachelor of Community Services",
    "Bachelor of Technology",
    "Bachelor of Film",
    "Bachelor of Science/Bachelor of Arts",
    "Bachelor of Business and Management",
    "Bachelor of Cyber Security",
    "Bachelor of Philosophy",
    "Bachelor of General Studies",
    "Bachelor of Political Science",
    "Bachelor of Dental Surgery",
    "Bachelor of Aviation",
    "Bachelor of Hospitality",
    "Bachelor of Cybersecurity",
    "Bachelor of Economics",
    "Bachelor of Marketing",
    "Bachelor of Games",
    "Bachelor of Physics",
    "Bachelor of Midwifery",
    "Foundation Program",
    "Bachelor of English",
    "Bachelor of Criminal Justice",
  ],

  "Master's": [
    "Master of Science",
    "Master of Engineering",
    "Master of Arts",
    "Master of Business Administration",
    "Master of Education",
    "Master of Chemistry",
    "Master of Management",
    "Master of Research",
    "Master of Philosophy",
    "Master of Physics",
    "Master of Information Technology",
    "Master of Business",
    "Master of Law (LLM)",
    "Master of Public Administration",
    "Master of Health",
    "Master of Public Health",
    "Master of Business and Management",
    "Master of Nursing",
    "Master of Communication",
    "Master of Pharmacy",
    "Master of Architecture",
    "Master of Accounting",
    "Master of Music",
    "Master of Social Science",
    "Master of Design",
    "Master of Engineering/Master of Science",
    "Master of Accounting and Finance",
    "Masters of Public Health",
    "Master of Computer Science",
    "Masters in Management",
    "Master of Public Policy",
    "Master of Finance",
    "Master of Hospitality",
    "Master of Clinical Dentistry",
    "Master of Environmental Science",
    "Master of Cybersecurity",
    "Master of Technology",
    "Master of Mathematics",
    "Master of Marketing",
    "Master of Commerce",
    "Master of Social Work",
    "Pre Masters",
    "Master of Literature",
    "Master of Biotechnology",
    "Master of Bioinformatics",
    "Master of Agriculture",
    "Master of Community Planning",
    "Master of Teaching",
    "Master of Data Science",
    "Master of Biology",
    "Master of Professional",
    "Master of Economics",
    "Master of Computing",
    "Master of Psychology",
    "Master of Energy",
    "Master of Chiropractic",
    "Master of Business Studies",
    "Master of Dietetics",
    "Master of Hydrogeology",
  ],

  PHD: [
    "Doctor of Philosophy",
    "Doctor of Business Administration",
    "Doctor of Pharmacy",
    "Doctor of Psychology",
    "Doctor of Nursing",
    "Doctor of Administration",
    "Doctor of Clinical Science",
    "Doctorate of Education",
    "Doctor of Optometry",
  ],

    Medical: ["Bachelor of Medicine", "Doctor of Medicine"],
};

  const courses = selectedDegree ? coursesByDegree[selectedDegree] : [];

  const handleSelect = (
    value: string,
    selected: string[],
    setSelected: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (selected.includes(value)) {
      setSelected((prev) => prev.filter((v) => v !== value));
    } else {
      if (selected.length >= 3) return;
      setSelected((prev) => [...prev, value]);
    }
  };

  const handleSelectDegree = (degree: DegreeType) => {
    setSelectedDegree(degree);
    setSelectedCourses([]);
    setShowMessage(true);

    setTimeout(() => {
      setShowMessage(false);
      setStep(2);
    }, 1000);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(false);
      }
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target as Node)) {
        setOpenCountryDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    let el: HTMLElement | null = formRef.current;
    while (el) {
      if (el.tagName === 'SECTION') {
        el.style.overflow = 'visible';
        break;
      }
      el = el.parentElement;
    }
  }, []);

  const isMessageVisible =
    showMessage ||
    (step === 2 && selectedCourses.length > 0) ||
    (step === 3 && selectedCountries.length > 0);

  return (
    <Box
      ref={formRef}
      sx={{
        maxWidth: "613px",
        position: "relative",
        backgroundColor: "common.white",
        border: "3px solid transparent",
        background: `linear-gradient(#fff, #fff) padding-box,
          radial-gradient(59.01% 257.44% at 54.19% 36.53%, 
          #FF94C0 0%, #FFCCB4 51.92%, #A0A0FD 88.94%) border-box`,
        borderRadius: isMessageVisible ? '0 0 16px 16px' : '16px',
        boxShadow: `
          0px 2px 20px 0px #D2E3FF,
          0px 6px 60px 0px #FFC4DC4D,
          0px 6px 40px 0px #C6C6C64D
        `,
        p: {xs: 2.8, sm: 3.5},
      }}
    >
      {/* Stepper */}
      <Box sx={{ position: "relative", mb: 2}}>
        {/* FULL GREY LINE */}
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: 0,
            width: "100%",
            height: 2,
            backgroundColor: "#E5E7EB",
            transform: "translateY(-50%)",
            zIndex: 0,
          }}
        />

        {/* GREEN PROGRESS LINE */}
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: 0,
            height: 2,
            width: `${((step - 1) / (3 - 1)) * 100}%`,
            backgroundColor: "#15803d",
            transform: "translateY(-50%)",
            zIndex: 1,
            transition: "width 0.3s ease",
          }}
        />

        {/* STEPS */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            position: "relative",
            zIndex: 2,
          }}
        >
          {[1, 2, 3].map((s) => {
            const isCompleted = s < step;
            const isCurrent = s === step;

            return (
              <Box
                key={s}
                sx={{
                  width: {xs: 20, sm: 24.8},
                  height: {xs: 20, sm: 24.8},
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",

                  ...(isCompleted && {
                    backgroundColor: "#15803d",
                    color: "#fff",
                  }),

                  ...(isCurrent && {
                    border: "2px solid #15803d",
                    backgroundColor: "#fff",
                  }),

                  ...(!isCompleted &&
                    !isCurrent && {
                      border: "2px solid #D1D5DB",
                      backgroundColor: "#fff",
                    }),
                }}
              >
                {isCompleted ? (
                  "✓"
                ) : (
                  <Box
                    sx={{
                      width: {xs: 6.5, sm: 7.75},
                      height: {xs: 6.5, sm: 7.75},
                      borderRadius: "50%",
                      backgroundColor: isCurrent ? "#15803d" : "#D1D5DB",
                    }}
                  />
                )}
              </Box>
            );
          })}
        </Box>
      </Box>
      
      {/* 🔥 KEEP YOUR STEPPER UI HERE EXACTLY (COPY SAME FROM ORIGINAL) */}

      {step === 1 && (
        <StepOne
          showMessage={showMessage}
          selectedDegree={selectedDegree}
          handleSelectDegree={handleSelectDegree}
          degrees={degrees}
        />
      )}

      {step === 2 && (
        <StepTwo
          selectedCourses={selectedCourses}
          setSelectedCourses={setSelectedCourses}
          openDropdown={openDropdown}
          setOpenDropdown={setOpenDropdown}
          dropdownRef={dropdownRef}
          handleSelect={handleSelect}
          setStep={setStep}
          courses={courses}
        />
      )}

      {step === 3 && (
        <StepThree
          selectedCountries={selectedCountries}
          setSelectedCountries={setSelectedCountries}
          openCountryDropdown={openCountryDropdown}
          setOpenCountryDropdown={setOpenCountryDropdown}
          countryDropdownRef={countryDropdownRef}
          handleSelect={handleSelect}
          setStep={setStep}
          selectedDegree={selectedDegree}
          selectedCourses={selectedCourses}
        />
      )}
    </Box>
  );
}