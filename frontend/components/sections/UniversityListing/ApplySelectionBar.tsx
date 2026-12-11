"use client";

import { Box, Button, Typography } from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import { useApplySelection } from "@/context/ApplySelectionContext";
import { useFormPopup } from "@/context/FormPopupContext";
import { universityForm } from "@/config/forms/university.form";
import palette from "@/theme/palette";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";

export default function ApplySelectionBar() {
  const { selected, selectedCount } = useApplySelection();
  const { openForm } = useFormPopup();

  if (selectedCount === 0) return null;

  const universityNames = [
    ...new Set(selected.map((item) => item.university.universityName)),
  ].join(", ");

  const programNames = [
    ...new Set(
      selected.map((item) => item.program.name || item.program.degreeName),
    ),
  ].join(", ");

  return (
    <Box
      sx={{
        position: "sticky",
        top: { xs: 78, sm: 78, md: 94, lg: 100 },
        zIndex: 10,
        ml: { xs: -1.8, sm: -2.5 },
        mr: { xs: -1.8, sm: -2.5 },
        pr: { xs: 2, sm: 2.5 },
        pl: { xs: 2, sm: 2.5 },
        background: '#fff'
      }}
    >
      <Box
        sx={{
          p: 3,
          borderRadius: 3,
          bgcolor: "#FFF7EC",
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "start", sm: "center" },
          flexDirection: { xs: "column", sm: "row" },
          // mb: 3,

          rowGap: 2,
        }}
      >
        <Box>
          <Typography
            variant="heading12"
            component="h4"
            mb={{ xs: 0.2, sm: 0.5 }}
            sx={{ fontSize: { xs: 16, lg: 20 }, lineHeight: 'normal !important', mb: 1.4 }}
          >
            Apply to all Shortlisted universities in one application.
          </Typography>

          <Box sx={{
                background: "linear-gradient(90deg, #FFD6D6 0%, #FFF8ED 107.45%)",
                p: '8px 12px',
                borderRadius: '36px',
                mt: 2,
                display: 'flex',
                gap: '10px', 
                width: 'max-content',
                alignItems: 'center'
              }}>
            <Box
              sx={{
                width: 30,
                height: 30,
                borderRadius: "50%",
                bgcolor: "#fff",
                border: "1px solid #d3d3d378",
                boxShadow: "0px 4px 4px 0px #D1D1D140",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all .2s ease",
              }}
            >
              <FavoriteRoundedIcon
                sx={{
                  color: "#E30C00",
                  fontSize: 18,
                }}
              />
            </Box>
            <Typography
              variant="heading10"
              component="p"
              color="#FF0E08"
              sx={{
                fontWeight: 500,
                fontSize: { xs: 14, lg: 16 },
                lineHeight: "normal !important",
              }}
            >
              {selectedCount} {selectedCount > 1 ? "Universities" : "University"} Shortlisted
            </Typography>
          </Box>



        </Box>

        <Button
          disabled={selectedCount === 0}
          variant="contained"
          size="small"
          endIcon={<ChevronRightIcon />}
          onClick={() =>
            openForm(universityForm, {
              mx_College_or_University: universityNames,
              mx_Program_Names: programNames,
            })
          }
          sx={{
            bgcolor: palette.pink[400],
            borderRadius: "8px",
            fontSize: 14,
            fontWeight: 600,
            p: "9px 12px",
          }}
        >
          Apply Now
        </Button>
      </Box>
      <Typography
        variant="body07"
        component="p"
        color="rgb(111, 108, 144)"
        sx={{
          fontSize: { xs: 12, lg: 12 },
          lineHeight: "normal !important",
          pt: 1,
          background: '#fff'
        }}
      >
        Note: You can apply to a maximum of 5 universities at a time.
      </Typography>

      <Box
        sx={{
          height: 44,
          background: "#fff",
          mt: "-20px",
          zIndex: -1,
          position: "relative",
        }}
      />
    </Box>
  );
}
