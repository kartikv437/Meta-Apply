import { Chip } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface FilterPillProps {
  label: string;
  onRemove: () => void;
}

export default function FilterPill({ label, onRemove }: FilterPillProps) {
  return (
    <Chip
      label={label}
      size="small"
      onDelete={onRemove}
      deleteIcon={<CloseIcon />}
      sx={{
        bgcolor: "transparent",
        color: "text.secosndary",
        fontFamily: "var(--font-heading)",
        fontSize: 12,
        fontWeight: 500,
        border: "1px solid #D0D0D0",
        background: '#e4e4e4',
        borderRadius: "20px",
        px: 0.6,
        py: 1.65,

        "& .MuiChip-label": {
          pr: '4px', 
          py: 0,
        },

        "& .MuiChip-deleteIcon": {
          color: "#202020",
          fontSize: 14,
          marginLeft: "0px",
          marginRight: "2px",
        },
      }}
    />
  );
}
