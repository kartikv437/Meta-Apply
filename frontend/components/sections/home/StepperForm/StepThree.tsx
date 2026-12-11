import { Box, Typography, Chip, Stack, Button } from "@mui/material";
import Image from "next/image";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CheckIcon from "@mui/icons-material/Check";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useFormPopup } from "@/context/FormPopupContext";
import { baseFields } from "@/config/forms/base.fields";
import InputBase from "@mui/material/InputBase";

const COUNTRIES: string[] = [
  "UK",
  "USA",
  "Canada",
  "New Zealand",
  "Ireland",
  "Russian Federation",
  "France",
  "Australia",
  "Spain",
  "Germany",
  "United Arab Emirates",
  "Malta",
  "Turkey",
  "Hungary",
  "Singapore",
  "Malaysia",
  "Switzerland",
  "Georgia",
  "Netherlands",
  "Greece",
  "Albania",
  "Uzbekistan",
  "Poland",
  "Mauritius",
  "Austria",
  "Korea (the Republic of)",
  "Lithuania",
  "Grenada",
  "Iran (Islamic Republic of)",
  "Kyrgyzstan",
  "Anguilla",
  "China",
  "Kazakhstan",
  "Cyprus",
  "Finland",
  "Saint Lucia",
];

type Props = {
  selectedCountries: string[];
  setSelectedCountries: React.Dispatch<React.SetStateAction<string[]>>;
  openCountryDropdown: boolean;
  setOpenCountryDropdown: (val: boolean) => void;
  countryDropdownRef: React.RefObject<HTMLDivElement | null>;
  handleSelect: any;
  setStep: (step: number) => void;
  selectedDegree: any;
  selectedCourses: string[];
};

export default function StepThree({
  selectedCountries,
  setSelectedCountries,
  openCountryDropdown,
  setOpenCountryDropdown,
  countryDropdownRef,
  handleSelect,
  setStep,
  selectedDegree,
  selectedCourses,
}: Props) {
  const { openForm } = useFormPopup();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const filteredCountries = COUNTRIES.filter((country) =>
    country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectWithClear = (country: string) => {
    handleSelect(country, selectedCountries, setSelectedCountries);
    setSearchQuery("");
    const willBeMax = !selectedCountries.includes(country) && selectedCountries.length === 2;
    if (willBeMax) setOpenCountryDropdown(false);
  };
  const handleFindUniversities = () => {
    const params = new URLSearchParams();

    const degreeValues = Array.isArray(selectedDegree)
      ? selectedDegree
      : selectedDegree
      ? [selectedDegree]
      : [];

    if (degreeValues.length > 0) params.set("degree", degreeValues.join(","));
    if (selectedCourses.length > 0) params.set("courses", selectedCourses.join(","));
    if (selectedCountries.length > 0) params.set("destinations", selectedCountries.join(","));

    router.push(`/university?${params.toString()}`);
  };

  return (
    <>
      {selectedCountries.length > 0 && (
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
          We've handpicked the best universities for you.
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
            sx={{ fontSize: "18px", color: "neutralBlue.700", cursor: "pointer", mr: "5px" }}
            onClick={() => setStep(2)}
          />
          Where do you want to study?{" "}
          <span style={{ color: "#161F9B" }}>(Max 3)*</span>
        </Typography>

        <Image src="/Home/Destination.svg" alt="degree" height={52} width={52} />
      </Box>

      <Box ref={countryDropdownRef} sx={{ position: "relative" }}>
        <Box
          onClick={() => selectedCountries.length < 3 && setOpenCountryDropdown(!openCountryDropdown)}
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
            cursor: selectedCountries.length >= 3 ? "default" : "pointer",
            background: "#fff",
          }}
        >
          {selectedCountries.map((country) => (
            <Chip
              key={country}
              label={country}
              onDelete={(e) => {
                e.stopPropagation();
                handleSelectWithClear(country);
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

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flex: 1,
              minWidth: 120,
            }}
          >
            {openCountryDropdown ? (
              <InputBase
                ref={inputRef}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destination..."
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
              selectedCountries.length === 0 && (
                <Typography
                  variant="heading13"
                  component="span"
                  fontWeight={400}
                  sx={{ fontSize: { xs: 16, sm: 18 } }}
                >
                  Choose Destination
                </Typography>
              )
            )}

            {selectedCountries.length < 3 && (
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

        {openCountryDropdown && (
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
              {filteredCountries.length === 0 ? (
                <Typography sx={{ color: "#9CA3AF", fontSize: 13, textAlign: "center", py: 1 }} variant="body06">
                  No destinations found
                </Typography>
              ) : (
                filteredCountries.map((country) => {
                  const isSelected = selectedCountries.includes(country);
                  const isDisabled = selectedCountries.length >= 3 && !isSelected;

                  return (
                    <Box
                      key={country}
                      onClick={() => !isDisabled && handleSelectWithClear(country)}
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
                          backgroundColor: isSelected ? "blueSelected" : "common.white",
                          borderColor: isSelected ? "blueSelected" : "#A1A1AA",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        {isSelected && (
                          <CheckIcon sx={{ fontSize: 16, color: "common.white" }} />
                        )}
                      </Box>
                      <Typography
                        variant="heading15"
                        component="span"
                        fontWeight={400}
                        sx={{ color: "#1C1D1F" }}
                      >
                        {country}
                      </Typography>
                    </Box>
                  );
                })
              )}
            </Stack>
          </Box>
        )}
      </Box>

      {selectedCountries.length > 0 && (
        <Box sx={{ display: "flex", justifyContent: "flex-end" }} mt={3}>
          <Button
            onClick={handleFindUniversities}
            variant="contained"
            fullWidth
            size="large"
            sx={{ px: 2, py: 1.5 }}
          >
            <AutoAwesomeIcon sx={{ mr: 1 }} />
            Find my Universities
          </Button>
        </Box>
      )}
    </>
  );
}