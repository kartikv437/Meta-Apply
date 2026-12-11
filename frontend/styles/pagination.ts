export const paginationStyles = {
  "& .MuiTouchRipple-root": {
    display: "none",
  },

  "& .MuiPaginationItem-root": {
    fontFamily: "var(--font-body)",
    fontSize: "12px",
    fontWeight: 600,
    color: "text.primary",
    border: "1px solid #F1F0F4",
    height: 32,
    width: 32,
    minWidth: 32,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: '50%',
    backgroundColor: "#fff",

    "&:hover": {
      backgroundColor: "#fff",
      border: "1px solid #FF3185",
    },
  },

  "& .MuiPaginationItem-root.Mui-selected": {
    backgroundColor: "#FF3185 !important",
    color: "common.white",
  },
};
