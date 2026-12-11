"use client";

import Image from "next/image";
import {
    Box,
    Button,
    Typography,
} from "@mui/material";
import Section from "@/components/common/Section";
import Link from "next/link";

export default function PremiumCounsellingHero() {
    return (
        <Section
            className="premiumCounsellingPage"
            sx={{
                position: "relative",
                pt: {xs: '3em !important', sm: '4em !important'},
                pb: '0em !important',
                // display: "flex",
                // flexDirection: {
                //     xs: "column",
                //     sm: "column",
                //     md: "column",
                //     lg: "row",
                //     xl: "row"
                // },
                // justifyContent: "space-between",

                // textAlign: {
                //     xs: "center",
                //     md: "center",
                //     lg: "left",
                // },
                // pb: {
                //     xl: 16,
                //     lg: 16,
                //     md: 12,
                //     xs: 24,
                // },
                backgroundImage: "url('/premium-counselling/Banner.webp')",
                backgroundSize: "cover",
                backgroundPosition: "bottom center",
                backgroundRepeat: "no-repeat",
                // mb: 10,
            }}
        >
            {/* STAR */}
            <Box

                sx={{
                    position: "absolute",
                    top: '-4em',
                    right: {xs: '12px', sm: 0},
                    width: {
                        xl: 91,
                        lg: 70,
                        sm: 55,
                        xs: 46,
                    },
                    height: {
                        xl: 200,
                        lg: 140,
                        sm: 55,
                        xs: 102,
                    },
                    zIndex: 5,
                }}
            >
                <Image
                    src="/premium-counselling/Star.svg"
                    alt="star"
                    fill
                    style={{ objectFit: "contain" }}
                />
            </Box>

            <Box
                sx={{
                    position: "relative",
                    // minHeight: {
                    //     xl: "760px", // unchanged
                    //     lg: "700px",
                    //     md: "auto",
                    //     xs: "auto",
                    // },

                    display: "flex",
                    flexDirection: {
                        xs: "column",
                        sm: "row",
                        md: "row",
                        lg: "row",
                        xl: "row", // unchanged
                    },
                    justifyContent: {xs: 'center', md: "space-between"},
                    flexWrap: {xs: 'wrap', md: 'nowrap'},
                    columnGap: {xs: 1.5, md: 0},
                    alignItems: {xs: 'center', sm: 'unset'}

                }}
            >
                {/* ================= LEFT CONTENT ================= */}
                <Box
                    sx={{
                        // width: "100%",
                        maxWidth: { xl: "490px", lg: "440px", md: "unset", xs: '100%' },
                        width: { md: "unset", xs: '100%' },
                        zIndex: 3,

                        // mt: {
                        //     xl: -6, // unchanged
                        //     lg: 0,
                        //     md: 0,
                        //     xs: 0,
                        // },

                        mb: {
                            xs: 4,
                            sm: 5,
                            md: 0,
                        },
                        textAlign: {xs: 'center', md: 'left'}
                    }}
                >
                    <Typography
                        component='h1'
                        sx={{
                            color: "#FFF",
                            fontFamily: "var(--font-heading)",
                            fontWeight: 600,
                            maxWidth: {xs: '60%', sm: '100%'},
                            margin: {xs: '0 auto', sm: 'unset'},

                            fontSize: {
                                xl: "80px",
                                lg: "64px",
                                md: "58px",
                                sm: "46px",
                                xs: "40px",
                            },

                            lineHeight: {
                                xl: "88px",
                                lg: "72px",
                                md: "68px",
                                xs: "50px",
                            },

                        }}
                    >
                        Premium {" "}
                        <Box sx={{display: {xs: 'none', md: 'block'}}}></Box>
                        Counselling
                    </Typography>

                    <Typography
                        component="p"
                        sx={{
                            color: "#FFF",
                            fontFamily: "var(--font-body)",
                            
                            fontSize: {
                                lg: "20px",
                                sm: "18px",
                                xs: "16px",
                            },

                            lineHeight: "140%",
                            mb: {xs: 4.5, md: 5.5},
                            mt: {xs: 3, md: 2.5},
                        }}
                    >
                        World's finest education, within reach.
                    </Typography>

                    {/* SHINY BUTTON */}
                    {/* <Button
                        href="#form"
                            sx={{
                                width: {
                                    xs: "100%",
                                    sm: "300px",
                                },
                                maxWidth: "300px",
                                minWidth: {
                                    xs: "100%",
                                    sm: "300px",
                                },
                                mx: {
                                    xs: "auto",
                                    lg: 0,
                                },
                                height: "77px",

                                p: 0,

                                color: "#FFF",
                                textTransform: "none",

                                fontFamily: "Open Sans",
                                fontWeight: 600,
                                fontSize: "20px",

                                borderRadius: "27px",

                                backgroundImage:
                                    "url('/premium-counselling/LiquidGlassButton-Dark.png')",

                                backgroundRepeat: "no-repeat",
                                backgroundPosition: "center",
                                backgroundSize: "100% 100%",

                                overflow: "visible",
                                position: "relative",

                                transition: "all .35s cubic-bezier(.4,0,0.2,1)",

                                "&::before": {
                                    content: '""',
                                    position: "absolute",
                                    inset: "-3px",
                                    borderRadius: "30px",
                                    background:
                                        "linear-gradient(180deg,#F2BC28 0%,#FFF0C8 100%)",
                                    zIndex: -1,
                                    opacity: 0.9,
                                },

                                "&::after": {
                                    content: '""',
                                    position: "absolute",
                                    inset: "0px",
                                    borderRadius: "27px",
                                    boxShadow:
                                        "0 0 25px rgba(255,255,255,.45), 0 0 60px rgba(192,106,255,.45)",
                                },
                            }}
                        >
                            Book a Free Counselling
                        </Button> */}
                    <Box className="button-wrap">
                        <Link href="#form"><button>Book a Free Counselling</button></Link>
                    </Box>
                </Box>

                {/* ================= STUDENT IMAGE ================= */}
                <Box
                    sx={{
                        position: {
                            xs: "relative",
                        },

                        // left: {
                        //     lg: "50%",
                        //     xl: "50%", // unchanged
                        // },

                        // transform: {
                        //     lg: "translateX(-50%)",
                        //     xl: "translateX(-50%)", // unchanged
                        // },

                        // bottom: {
                        //     xl: -50, // unchanged
                        //     lg: -50,
                        //     md: 0,
                        // },

                        // mt: {
                        //     xs: 4,
                        //     sm: 5,
                        //     md: 0,
                        // },
                        ml: {xs: 0, md: '-20px'},

                        width: {
                            xl: "497px", // unchanged
                            lg: "420px",
                            md: "340px",
                            sm: "304px",
                            xs: "231px",
                        },

                        height: {
                            xl: "673px", // unchanged
                            lg: "560px",
                            md: "460px",
                            sm: "412px",
                            xs: "312px",
                        },

                        // zIndex: 2,
                    }}
                >
                    <Image
                        src="/premium-counselling/girl-img.webp"
                        alt="student"
                        fill
                        priority
                        style={{
                            objectFit: "contain",
                            objectPosition: 'bottom'
                        }}
                    />
                </Box>

                {/* ================= RIGHT CONTENT ================= */}
                <Box
                    sx={{
                        // width: {
                        //     xl: "360px", // unchanged
                        //     lg: "320px",
                        //     md: "320px",
                        //     sm: "100%",
                        //     xs: "100%",
                        // },
                        display: {xs: 'none', sm: 'block'},
                        pb: 9,

                        mt: 'auto',

                        // maxWidth: {
                        //     xl: "360px", // unchanged (implicit via width above, kept for parity)
                        //     xs: "360px",
                        // },

                        // color: "#FFF",
                        // zIndex: 3,

                        // mt: {
                        //     xl: 40, // unchanged
                        //     lg: 6,
                        //     md: 6,
                        //     sm: 4,
                        //     xs: 4,
                        // },

                        // display: { xs: "none", lg: "block" },

                        // textAlign: {
                        //     xs: "center",
                        //     md: "center",
                        //     lg: "left",
                        // },
                    }}
                >
                    {/* GLASS BUTTON */}
                    <Box
                        sx={{
                            width: "max-content",
                            p: {xs: '0.85em 1.67em', sm: '0.6em 1.2em', md: '0.6em 1.3em', lg: '0.85em 1.67em'},
                            // height: "56px",

                            // display: "flex",
                            // justifyContent: "center",
                            // alignItems: "center",
                            // mx: { xs: "auto", lg: 0 },

                            borderRadius: "50px",

                            // background: "linear-gradient(180deg, rgba(255,255,255,.08) 0%, rgba(255,255,255,.02) 100%)",

                            // backdropFilter: "blur(10px)",

                            // border: "1px solid rgba(255,255,255,.15)",

                            boxShadow: `
                            0 0 1px 0 rgb(255 255 255 / 40%), 
                            inset 1px 1px 1px rgb(255 255 255 / 40%), 
                            inset -1px -1px 1px rgb(255 255 255 / 25%), 
                            inset 1px 1px 4px rgb(255 255 255 / 60%)
                            `,

                            transition: ".3s ease",
                        }}
                    >
                        <Typography
                            sx={{
                                fontFamily: "Plus Jakarta Sans",
                                fontWeight: 600,
                                fontSize: {xs: 14, md: 14, lg: 16},
                                color: "#FFF",
                            }}
                        >
                            Global Success Path
                        </Typography>
                    </Box>

                    {/* ARROW */}
                    <Box
                        sx={{
                            mt: 2,

                            ml: {
                                lg: 7,
                                xs: 6,
                            },

                            display: "flex",

                            justifyContent: {
                                xs: "flex-start",
                                lg: "flex-start",
                            },
                        }}
                    >
                        <Box sx={{position: 'relative', height: {xs: 79, md: 120}, width: {xs: 70, md: 90}}}>
                            <Image
                                src="/premium-counselling/Arrow.svg"
                                alt="arrow"
                                fill
                                style={{objectFit: 'contain'}}
                            />
                        </Box>
                    </Box>

                    <Typography
                        variant="body05"
                        component='p'
                        sx={{
                            maxWidth: {xs: 245, md: 245, lg: 356},
                            mx: { xs: "auto", lg: 0 },
                            pl: {xs: '2em', md: '1.2em', lg: 5.5},
                            color: "#FFF",
                            lineHeight: "140%",
                            fontSize: {xs: 14, sm: 13, md: 14, lg: 16},
                        }}
                    >
                        For those who aspire to the world's best universities and
                        refuse to let anything hold them back, the Global Success Path
                        is designed to turn ambitions into achievements.
                    </Typography>
                </Box>
            </Box>

        </Section>
    );
}