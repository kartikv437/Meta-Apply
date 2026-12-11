import { Box, Checkbox, FormControlLabel } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";

interface FilterCheckboxProps {
  label: string;
  checked: boolean;
  onChange: () => void;
}

export default function FilterCheckbox({
  label,
  checked,
  onChange,
}: FilterCheckboxProps) {
  return (
    <FormControlLabel
      control={
        <Checkbox
          checked={checked}
          onChange={onChange}
          disableRipple
          icon={
            <Box
              component="span"
              sx={{
                width: { xs: 16, lg: 20 },
                height: { xs: 16, lg: 20 },
                background: '#fff',
                border: "1px solid #A1A1AA",
                borderRadius: {xs: '5px', lg: '6px'},
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxSizing: "border-box",
              }}
            />
          }
          checkedIcon={
            <Box
              component="span"
              sx={{
                width: { xs: 16, lg: 20 },
                height: { xs: 16, lg: 20 },
                background: "#0065FF",
                borderRadius: {xs: '5px', lg: '6px'},
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CheckIcon
                sx={{
                  color: "#fff",
                  fontSize: 16,
                  fontWeight: 700,
                }}
              />
            </Box>
          }
          sx={{
            p: 0,
            mr: 1.5,
            display: "block",
            "&:hover": {
              backgroundColor: "transparent",
            },
          }}
        />
      }
      label={label}
      sx={{
        ml: 0,
        mr: 0,
        mb: { xs: 1.2, lg: 1.5 },
        alignItems: "center",

        "& .MuiFormControlLabel-label": {
          fontSize: { xs: "12px", lg: "14px" },
          fontWeight: 400,
          color: "#202020",
          lineHeight: { xs: "18px", lg: "16px" },
          fontFamily: "var(--font-heading)",
        },
      }}
    />
  );
}
