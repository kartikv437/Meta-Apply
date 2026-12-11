import { Box, Typography, Chip, Stack, Button } from "@mui/material";
import Image from "next/image";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CheckIcon from "@mui/icons-material/Check";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useRef, useState } from "react";
import InputBase from "@mui/material/InputBase";

type Props = {
  selectedCourses: string[];
  setSelectedCourses: React.Dispatch<React.SetStateAction<string[]>>;
  openDropdown: boolean;
  setOpenDropdown: (val: boolean) => void;
  dropdownRef: React.RefObject<HTMLDivElement | null>;
  handleSelect: any;
  setStep: (step: number) => void;
  courses: string[];
};

export default function StepTwo({
  selectedCourses,
  setSelectedCourses,
  openDropdown,
  setOpenDropdown,
  dropdownRef,
  handleSelect,
  setStep,
  courses,
}: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const filteredCourses = courses.filter((course) =>
    course.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectWithClear = (course: string) => {
    handleSelect(course, selectedCourses, setSelectedCourses);
    setSearchQuery("");
    const willBeMax = !selectedCourses.includes(course) && selectedCourses.length === 2;
    if (willBeMax) setOpenDropdown(false);
  };

  return (
    <>
      {selectedCourses.length > 0 && (
        <Typography
          variant="heading15"
          component="div"
          sx={{
            background: "#FFF0CD",
            color: "#BA7A00",
            borderRadius: "16px 16px 0 0",
            width: "calc(100% + 6px)",
            position: "absolute",
            left: "-3px",
            textAlign: "center",
            p: 0.75,
            top: { xs: "-33px", sm: "-36px" },
            fontSize: { xs: 12, sm: 14 },
          }}
        >
          Great pick(s) 👏You're one step closer to your goal.
        </Typography>
      )}

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 3,
        }}
        mb={2}
      >
        <Typography
          variant="heading12"
          component="h5"
          sx={{ color: "#161F9B", fontSize: { xs: 18, md: 20 } }}
        >
          <KeyboardBackspaceIcon
            sx={{
              fontSize: "18px",
              color: "neutralBlue.700",
              cursor: "pointer",
              mr: "5px",
            }}
            onClick={() => setStep(1)}
          />
          Which course are you interested in?{" "}
          <span style={{ color: "#161F9B" }}>(Max 3)*</span>
        </Typography>

        <Image src="/Home/Course.svg" alt="degree" height={52} width={52} />
      </Box>

      <Box ref={dropdownRef} sx={{ position: "relative", mb: 0 }}>
        <Box
          onClick={() => selectedCourses.length < 3 && setOpenDropdown(!openDropdown)}
          sx={{
            border: "1px solid #A8A7BC",
            borderRadius: "16px",
            pl: 2.5,
            pr: 1.25,
            py: 1,
            minHeight: { xs: 50, sm: 60 },
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1,
            cursor: "pointer",
            background: "#fff",
          }}
        >
          {/* Chips for selected courses */}
          {selectedCourses.map((course) => (
            <Chip
              key={course}
              label={course}
              onDelete={(e) => {
                e.stopPropagation();
                handleSelectWithClear(course);
              }}
              sx={{
                borderRadius: "20px",
                backgroundColor: "common.white",
                border: "1px solid #052F5F29",
                color: "gray.800",
                fontSize: "10.72px",
                height: "28px",
              }}
            />
          ))}

          {/* Search input + expand icon — always visible when dropdown is open or no selection */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flex: 1,
              minWidth: 120,
            }}
          >
            {openDropdown ? (
              <InputBase
                ref={inputRef}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses..."
                onClick={(e) => e.stopPropagation()}
                autoFocus
                sx={{
                  flex: 1,
                  typography: "heading14",
                  color: "#1C1D1F",
                  "& input": { p: 0 },
                }}
              />
            ) : (
              selectedCourses.length === 0 && (
                <Typography
                  variant="heading13"
                  component="span"
                  fontWeight={400}
                  sx={{ fontSize: { xs: 16, sm: 18 } }}
                >
                  Choose Courses
                </Typography>
              )
            )}

            {selectedCourses.length < 3 && (
              <Box
                sx={{
                  backgroundColor: "#E6EFFF",
                  borderRadius: "12px",
                  p: { xs: "7.5px 6.5px", sm: "9.5px 8.5px" },
                  ml: "auto",
                  flexShrink: 0,
                }}
              >
                <ExpandMoreIcon sx={{ color: "#000000", fontSize: "30px" }} />
              </Box>
            )}
          </Box>
        </Box>

        {openDropdown && (
          <Box
            sx={{
              position: "absolute",
              top: "110%",
              width: "100%",
              maxHeight: 300,
              overflowY: "auto",
              borderRadius: "12px",
              backgroundColor: "common.white",
              zIndex: 10,
              boxShadow: "0px 10px 30px rgba(0,0,0,0.1)",
              p: 3,
            }}
          >
            <Stack spacing={1.5}>
              {filteredCourses?.length === 0 ? (
                <Typography
                  sx={{
                    color: "#9CA3AF",
                    fontSize: 13,
                    textAlign: "center",
                    py: 1,
                  }}
                  variant="body06"
                >
                  No courses found
                </Typography>
              ) : (
                filteredCourses?.map((course) => {
                  const isSelected = selectedCourses.includes(course);
                  const isDisabled = selectedCourses.length >= 3 && !isSelected;

                  return (
                    <Box
                      key={course}
                      onClick={() =>
                        !isDisabled && handleSelectWithClear(course)
                      }
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        borderRadius: 2,
                        cursor: isDisabled ? "not-allowed" : "pointer",
                        opacity: isDisabled ? 0.5 : 1,
                      }}
                    >
                      <Box
                        sx={{
                          width: 20,
                          height: 20,
                          border: "1px solid",
                          borderRadius: "6px",
                          backgroundColor: isSelected
                            ? "blueSelected"
                            : "common.white",
                          borderColor: isSelected ? "blueSelected" : "#A1A1AA",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        {isSelected && (
                          <CheckIcon
                            sx={{ fontSize: 16, color: "common.white" }}
                          />
                        )}
                      </Box>
                      <Typography
                        variant="heading15"
                        component="span"
                        fontWeight={400}
                        sx={{ color: "#1C1D1F" }}
                      >
                        {course}
                      </Typography>
                    </Box>
                  );
                })
              )}
            </Stack>
          </Box>
        )}
      </Box>

      {selectedCourses.length > 0 && (
        <Box sx={{ display: "flex", justifyContent: "flex-end" }} mt={3}>
          <Button
            onClick={() => setStep(3)}
            variant="contained"
            size="medium"
            sx={{ fontWeight: 500 }}
          >
            Next <ChevronRightIcon sx={{ fontSize: "20px" }} />
          </Button>
        </Box>
      )}
    </>
  );
}