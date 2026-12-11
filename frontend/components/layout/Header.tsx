"use client";

import Link from "next/link";
import Image from "next/image";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useState, useRef, useEffect, useMemo } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import MegaMenu from "@/components/MegaMenu/MegaMenu";
import { Tab } from "@/types/megamenu";
import MenuIcon from "@mui/icons-material/Menu";
import { IconButton, useTheme, useMediaQuery } from "@mui/material";
import MobileMenu from "@/components/MegaMenu/MobileMenu";
import { useRouter } from "next/navigation";

/* ---------------- TYPES ---------------- */

type Menu = {
  id: number;
  Title: string;
  Slug: "study-abroad" | "testprep" | "explore" | "partner-with-us";
  Type: "mega" | "link";
  Link?: string;
};

type HeaderProps = {
  menus: Menu[];
  tabs: Tab[];
};

/* ---------------- COMPONENT ---------------- */

export default function Header({ menus, tabs }: HeaderProps) {
  const [activeMenu, setActiveMenu] = useState<Menu["Slug"] | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const router=useRouter();
const pathname = usePathname();
const searchParams = useSearchParams();
const hasTabParam = searchParams.has("search");
  const closeMegaMenu = () => {
    setActiveMenu(null);
  };

  const headerRef = useRef<HTMLDivElement>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));

  /* ---------------- OUTSIDE CLICK ---------------- */

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setActiveMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  /* ---------------- DERIVED ---------------- */

  const isMegaOpen = useMemo(() => {
    return menus?.some(
      (menu) => menu.Slug === activeMenu && menu.Type === "mega"
    );
  }, [menus, activeMenu]);

  /* ---------------- HANDLER ---------------- */

  const handleToggleMenu = (menu: Menu) => {
    if (menu.Type !== "mega") return;

    setActiveMenu((prev) =>
      prev === menu.Slug ? null : menu.Slug
    );
  };

  const handleTextClick = (menu: Menu) => {
    if (menu.Type !== "mega") return;

    // EXPLORE → only toggle mega menu
    // if (menu.Slug === "explore") {
    //   setActiveMenu((prev) =>
    //     prev === menu.Slug ? null : menu.Slug
    //   );
    //   return;
    // }

    // // STUDY ABROAD → navigate + close
    // if (menu.Slug === "study-abroad") {
    //   setActiveMenu(null);
    //   router.push("/study-abroad-destination");
    //   return;
    // }

    // // TESTPREP → navigate + close
    // if (menu.Slug === "testprep") {
    //   setActiveMenu(null);
    //   router.push("/test-prep");
    //   return;
    // }
    setActiveMenu((prev) =>
      prev === menu.Slug ? null : menu.Slug
    );

  };


  /* ---------------- RENDER ---------------- */

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{ backgroundColor: "white", boxShadow: '0px 20px 40px 0px #E1E1E133' }}
      ref={headerRef}
    >
      <Container maxWidth="xl" sx={{ position: "relative" }}>
        <Toolbar
          sx={{ justifyContent: "space-between", py: {xs: 2, lg: 2.5} }}
          disableGutters
        >
          {/* LOGO */}
          <Box  sx={{ width: { xs: 140, sm: 140, md: 193 } }}>
            <Link href="/" className="HeaderLogoLink">
              <Image
                src="/Header/mie-logo.svg"
                alt="MetaApply Logo"
                width={193}
                height={62}
                priority
                style={{
                  width: "100%",
                  height: "auto",
                }}
                className="HeaderLogo"
              />
            </Link>
          </Box>

          {/* NAV */}
          {isMobile 
          ? (
            <IconButton onClick={() => setMobileOpen(true)}>
              <MenuIcon sx={{fontSize: 30, color: '#031621'}} className="hamburgerIcon"/>
            </IconButton>
          ) : 
          (
            <Box display="flex" alignItems="center" gap={3}>
              {/* <Button variant="outlined" color="primary">
                Book 1:1 Counselling
              </Button> */}

              <Box display="flex" alignItems="center" gap={3}>
                {menus?.map((menu) => {
                  const isOpen = activeMenu === menu.Slug;
                  const isActive =
                    menu.Slug === "study-abroad"
                      ? (
                          pathname.startsWith("/study-abroad-destination") ||
                          pathname.startsWith("/premium-counselling") ||
                          pathname.startsWith("/metafinance") ||
                          pathname.startsWith("/metafly") ||
                          pathname.startsWith("/metastay") ||
                          pathname.startsWith("/metainsure") ||
                          pathname.startsWith("/mbbs") ||
                          (pathname.startsWith("/university") && hasTabParam) ||
                          isOpen
                        )

                      : menu.Slug === "testprep"
                      ? (
                          pathname.startsWith("/test-prep") ||
                          pathname.startsWith("/nextstep") ||
                          isOpen
                        )

                      : menu.Slug === "explore"
                      ? (
                          pathname.startsWith("/cost-budget-calculator") ||
                          pathname.startsWith("/check-your-loan-eligibility") ||
                          pathname.startsWith("/visa-success-calculator") ||
                          pathname.startsWith("/podcast") ||
                          (pathname.startsWith("/university") && !pathname.startsWith("/university-partner")) || 
                          pathname.startsWith("/blogs") ||
                          pathname.startsWith("/events") ||
                          pathname.startsWith("/media-coverage") ||
                          pathname.startsWith("/refer-and-earn") ||
                          pathname.startsWith("/study-abroad-news") ||
                          pathname.startsWith("/student-ambassador-program") ||
                          isOpen
                        )

                          : menu.Slug === "partner-with-us"
                            ? (
                              pathname.startsWith("/university-partner") ||
                              pathname.startsWith("/metaapply-amplify") ||
                              pathname.startsWith("/recruitment-partner") ||
                              pathname.startsWith("/franchise-partner") ||
                              isOpen
                            ) :
                      pathname === `/${menu.Slug}`;
                  const isLink = menu.Type === "link";

                  return (
                    <Box
                      key={menu.id}
                      display="flex"
                      alignItems="center"
                      sx={{ cursor: "pointer" }}
                      className="headerLink"
                    >
                      {/* TEXT */}
                      {isLink ? (
                        <Link
                          href={`/${menu.Slug}`}
                          style={{ textDecoration: "none" }} 
                          onClick={closeMegaMenu}
                        >
                          <Typography
                            sx={{
                              fontWeight: 400,
                              color: isActive
                                ? "primary.main"
                                : "text.primary",
                            }}
                            variant="heading14"
                          >
                            {menu.Title}
                          </Typography>
                        </Link>
                      ) : (
                        <Typography
                          onClick={() => handleTextClick(menu)}
                          sx={{
                            fontWeight: 400,
                            color: isActive
                              ? "primary.main"
                              : "text.primary",
                          }}
                          variant="heading14"
                        >
                          {menu.Title}
                        </Typography>
                      )}

                      {/* ICON */}
                      {menu.Type === "mega" && (
                        <ExpandMoreIcon
                        className="expandIcon"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleMenu(menu);
                          }}
                          sx={{
                            fontSize: 22,
                            ml: 0.5,
                            color: isActive
                              ? "primary.main"
                              : "text.primary",
                            transform: isOpen
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                            transition: "0.3s",
                            cursor: "pointer",
                          }}
                        />
                      )}
                    </Box>
                  );
                })}
              </Box>

              {/* RIGHT SIDE */}
              <Box display="flex" gap={2}>
                <div className="gtranslate_wrapper"></div>
                <Button variant="outlined" color="primary" size="small" href="https://portal.metaapply.io/login/" target="_blank">
                  Sign In
                </Button>
              </Box>
            </Box>
          )}
        
        </Toolbar>

        {/* MEGA MENU */}
        {!isMobile ?  
          <MegaMenu open={isMegaOpen} type={activeMenu} tabs={tabs} onNavigate={closeMegaMenu}/>: 
          <MobileMenu
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            tabs={tabs}
          />
        }
      </Container>
    </AppBar>
  );
}
