import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Section from "@/components/common/Section";

const FONT = "var(--font-lato)";
const BODY = "var(--font-DM_Sans)";

export default function YorkEligibility() {
    return (
        <Section spacing="md" sx={{ pb: '0 !important' }}>
            <Box>

                {/* Heading */}
                <Typography
                    component="h6"
                    sx={{
                        fontFamily: FONT,
                        fontSize: {xs: "16px", lg: "20px"},
                        fontWeight: 700,
                        color: "#E85D26",
                        letterSpacing: "1.2px",
                        mb: "8px",
                        textTransform: 'uppercase',
                        textAlign: 'center'
                    }}
                >
                    Eligibility
                </Typography>

                <Typography
                    component="h2"
                    variant="heading07"
                    sx={{
                        fontFamily: FONT,
                        color: "#0D1F4E",
                        fontWeight: 700,
                        mb: { xs: 3, sm: 4, md: 5, lg: 6 },
                        textAlign: 'center'
                    }}
                >
                    Simple Entry Requirements for Indian Students
                </Typography>

                {/* ================= TOP CARD ================= */}

                <Box
                    sx={{
                        border: "1px solid #E8EAF3",
                        background: '#FFFBFD',
                        borderRadius: "14px",
                        overflow: "hidden",
                        display: "flex",
                        flexDirection: {xs: "column", lg: "row"},
                        mb: 4,
                        px: {xs: 2.5, sm: 3.4},
                        py: {xs: 3.5, sm: 5.5},
                        alignItems: {xs: "start", lg: "center"},
                        gap: 3.5
                    }}
                >
                    {/* Left */}

                    <Box>
                        <Typography
                            variant="heading11"
                            sx={{
                                color: "#0D1F4E",
                                fontWeight: 700,
                                lineHeight: 1.4,
                                fontFamily: FONT,
                                whiteSpace: 'noWrap'
                            }}
                        >
                            English Entry-
                            <Box sx={{display: {xs: "block", sm: "inline-block", lg: "block"}}}>IELTS 5.5 or MOI Waiver</Box>
                        </Typography>
                    </Box>

                    {/* Right */}

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                            xs: "1fr",
                            md: "1fr 44px 1.35fr",
                            lg: "1fr 44px 1.35fr",
                            },
                            gap: 2.2
                        }}
                    >
                        {/* IELTS */}
                        <Box
                            sx={{
                                px: 2,
                                pt: 2,
                                pb: 2.5,
                                background: '#FFFFFF'
                            }}
                        >
                            <Typography
                                variant="body05"
                                component='h6'
                                sx={{
                                    color: "#FD3280",
                                    fontWeight: 700,
                                    mb: 1.5,
                                    fontFamily: FONT,
                                    lineHeight: 'normal'
                                }}
                            >
                                Option A · IELTS
                            </Typography>

                            <Typography
                                variant="body06"
                                component='p'
                                sx={{
                                    color: "#22253C",
                                    lineHeight: "17.8px",
                                    fontFamily: BODY,
                                    mb: 0.5
                                }}
                            >
                                <strong>Bachelor's</strong> – 5.5 overall (min 5.0)
                            </Typography>

                            <Typography
                                variant="body06"
                                component='p'
                                sx={{
                                    color: "#22253C",
                                    lineHeight: "17.8px",
                                    fontFamily: BODY
                                }}
                            >
                                <strong>Master's</strong> – 6.5 overall (min 5.5)
                            </Typography>
                        </Box>

                        {/* OR */}

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                
                            }}
                        >
                            <Box
                                sx={{
                                    width: {xs: 34, md: 44},
                                    height: {xs: 34, md: 44},
                                    borderRadius: "50%",
                                    background: "#20245C",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                <Typography
                                    component="p"
                                    variant="body04"
                                    sx={{
                                        color: "#fff",
                                        fontWeight: 700,
                                        fontFamily: FONT,
                                        fontSize: {xs: 14, md: 18}
                                    }}
                                >
                                    OR
                                </Typography>
                            </Box>
                        </Box>

                        {/* MOI */}

                        <Box
                            sx={{
                               px: 2,
                                pt: 2,
                                pb: 2.5,
                                background: '#FFFFFF'
                            }}
                        >
                            <Typography
                                variant="body05"
                                component='h6'
                                sx={{
                                    color: "#FD3280",
                                    fontWeight: 700,
                                    mb: 1.5,
                                    fontFamily: FONT,
                                    lineHeight: 'normal'
                                }}
                            >
                                Option B · MOI Waiver — No IELTS
                            </Typography>

                            <Typography
                                variant="body06"
                                component='p'
                                sx={{
                                    color: "#22253C",
                                    lineHeight: "20px",
                                    fontFamily: BODY
                                }}
                            >
                                Studied in <strong>English medium? Exempt from IELTS — </strong> 
                                just submit an <strong>MOI</strong> letter/transcript.
                                Conditional admission available.
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                {/* ================= LOWER CARDS ================= */}

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            lg: "1fr 1fr",
                        },
                        gap: 3.5,
                    }}
                >
                    {/* Bachelor */}

                    <EligibilityCard
                        badge="Bachelor's"
                        title="BA / BSc · 4 yrs"
                        points={[
                            "Class XII (CBSE / CISCE / State Board / IB / A-Levels) granting university entry.",
                            "Minimum ~60% or equivalent (IB 28, A-Levels satisfactory).",
                            "Not graduated yet? Interim / predicted transcripts accepted.",
                        ]}
                    />

                    {/* Masters */}

                    <EligibilityCard
                        badge="Master's"
                        title="MA / MSc / LLM · 1 yr"
                        points={[
                            "Recognised Bachelor's, any field — UK 2:2 / ≈ 50%+ (lower case-by-case).",
                            "Programme-specific: Web/Mobile Dev → CS/IT · Clinical Neuropsych → Psychology/health · LLM → Law.",
                            "Not graduated yet? Latest transcripts accepted.",
                        ]}
                    />
                </Box>

                {/* Bottom */}

                <Typography
                    component='h6'
                    sx={{
                        mt: 2.3,
                        color: "#0D1F4E",
                        fontFamily: BODY,
                        fontWeight: 700,
                        lineHeight: "normal",
                        fontSize: {
                            xs: 14,
                            md: 18,
                        },
                    }}
                >
                    POST-STUDY WORK PERMIT -
                    <Typography
                        component="span"
                        sx={{
                            fontFamily: BODY,
                            fontWeight: 400,
                            color: "#22253C",
                            ml: 1,
                            fontSize: {
                                xs: 14,
                                md: 16,
                            },
                        }}
                    >
                       Stay back in Greece up to 12 months after graduation to find work or start a business - convertible to a work permit.
                    </Typography>
                </Typography>
            </Box>
        </Section>
    );
}

interface CardProps {
    badge: string;
    title: string;
    points: string[];
}

function EligibilityCard({ badge, title, points }: CardProps) {
    return (
        <Box
            sx={{
                border: "1px solid #E8EAF3",
                borderRadius: "12px",
                px: 3,
                pt: 3.5,
                pb: 2,
                background: "#fff",
                boxShadow: '0 3px 12px 0 rgb(32 36 92 / 5%)'
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mb: 2,
                    flexWrap: "wrap",
                }}
            >
                <Box
                    sx={{
                        background: "#20245C",
                        color: "#fff",
                        px: 1.2,
                        py: "2px",
                        borderRadius: "30px",
                        fontWeight: 600,
                        fontSize: 12,
                        fontFamily: BODY
                    }}
                >
                    {badge}
                </Box>

                <Typography
                    sx={{
                        color: "#FD3280",
                        fontWeight: 600,
                        fontSize: 12,
                        fontFamily: BODY
                    }}
                >
                    {title}
                </Typography>
            </Box>

            {points.map((item) => (
                <Box
                    key={item}
                    sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 1.5,
                        py: {xs: 1.2, sm: 1.5},
                        borderBottom: "1px solid #E8EAF3",

                        "&:last-child": {
                            borderBottom: "none",
                        },
                    }}
                >
                    <Box
                        sx={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background: "#FD3280",
                            mt: {xs: "8px", sm: "4px"},
                            flexShrink: 0,
                        }}
                    />

                    <Typography
                        variant="body06"
                        component='p'
                        sx={{
                            color: "#22253C",
                            lineHeight: "17.8px",
                            fontFamily: BODY
                        }}
                    >
                        {item}
                    </Typography>
                </Box>
            ))}
        </Box>
    );
}