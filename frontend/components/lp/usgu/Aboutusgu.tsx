import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Section from "@/components/common/Section";
import DynamicLeadForm from "@/components/forms/DynamicLeadForm";
import LsqWidget, { LsqWidgetConfig } from "../Lsqwidget";

export interface LpHeroBannerProps {
  lsqWidget?: LsqWidgetConfig;
  formSchema?: any;
}

export default function AboutUSGU({ lsqWidget, formSchema }: LpHeroBannerProps) {
  return (
    <Section id="about-usgu" spacing="lg" sx={{ background: "#fff", px: { xs: 2, sm: 3, md: 3, lg: 0 } }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", lg: "row" },
          gap: { xs: 4, sm: 5, md: 5, lg: 6 },
          alignItems: "start",
          justifyContent: "space-between",
        }}
      >
        {/* Left: About text */}
        <Box sx={{ width: { xs: "100%", lg: "50%" } }}>
          <Typography
            component="h2"
            variant="heading07"
            sx={{ mb: { xs: 3, lg: 4.5 }, color: "#042A72" }}
          >
            About{" "}
            <Box component="span" sx={{ color: "#ff3185" }}>
              USGU
            </Box>
          </Typography>

          <Typography
            variant="body03"
            component="p"
            sx={{ lineHeight: "31px", mb: "16px" }}
          >
            Founded in 2003, the United States Global University (USGU) has evolved over the years into one of the most forward-thinking institutions dedicated to making high-quality, career-focused education accessible to students worldwide. With flexible online, offline, and hybrid programs, a U.S.-based curriculum, and expert faculty, USGU empowers students to gain real-world skills and global recognition.
          </Typography>

          <Typography
            variant="body03"
            component="p"
            sx={{ lineHeight: "31px" }}
          >
            Committed to preparing students for the real world, USGU, now in collaboration with MetaApply IE, offers its exclusive programs to Indian students through flexible batches, helping them achieve international standards of education.
          </Typography>
        </Box>

        {/* Right: Form */}
        <Box
          id="form-direct"
          sx={{width: {xs:"100%",lg:'550px'}, boxShadow: '0 20px 38px 0 rgb(156 156 156 / 50%)', borderRadius: '16px'}}
        >
          {lsqWidget ? (
            // ✅ LSQ third-party widget — script injected via useEffect
            <LsqWidget {...lsqWidget} />
          ) : formSchema ? (
            // ✅ Internal DynamicLeadForm — default behaviour
            <DynamicLeadForm
              key={formSchema.formId}
              schema={formSchema}
              Setwidth={{
                xs: "100%",
                sm: "100%",
                md: "100%",
                lg: "100%",
                xl: "formWidth",
              }}
            />
          ) : null}
      </Box>
      </Box>
    </Section>
  );
}