"use client";

import { Box, Container, IconButton } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./lp-header.module.css";

export interface NavMenuItem {
  label: string;
  href: string;
}

interface LpHeaderProps {
  secondLogo?: string;
  secondLogoWidth?: number;
  secondLogoHeight?: number;
  secondLogoHref?: string;
  menuItems?: NavMenuItem[];
}

// ← smooth scroll helper, no # in URL
function scrollToSection(sectionId: string) {
  const id = sectionId.replace("#", ""); // strip # if passed
  const el = document.getElementById(id);
  if (!el) return;
  const headerHeight = 80; // adjust to your header height
  const top = el.getBoundingClientRect().top + window.scrollY - headerHeight;
  window.scrollTo({ top, behavior: "smooth" });
}

export default function LpHeader({
  secondLogo,
  secondLogoWidth = 120,
  secondLogoHeight = 50,
  secondLogoHref,
  menuItems,
}: LpHeaderProps) {
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!headerRef.current) return;
      headerRef.current.classList.toggle(styles.scrolled, window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const secondLogoImage = secondLogo ? (
    <Image
      src={secondLogo}
      alt="Partner Logo"
      width={secondLogoWidth}
      height={secondLogoHeight}
      style={{
        width: "auto",
        height: "auto",
        maxWidth: secondLogoWidth,
        maxHeight: secondLogoHeight,
      }}
    />
  ) : null;

  const hasMenu = menuItems && menuItems.length > 0;

  return (
    <>
      <header ref={headerRef} className={`${styles.header} lp-header`}>
        <Container maxWidth="xl" sx={{ position: "relative" }}>
          <div className={styles.toolbar}>
            {/* Primary logo — always shown */}
            <Box sx={{ width: { xs: 140, sm: 140, md: 193 } }}>
              <Link href="#">
                <Image
                  src="/Header/mie-logo.svg"
                  alt="MetaApply Logo"
                  width={193}
                  height={62}
                  style={{ width: "100%", height: "auto" }}
                />
              </Link>
            </Box>

            {/* Secondary logo — only if secondLogo prop is passed */}
            {secondLogo && (
              <Box sx={{ display: "flex", alignItems: "center" }}>
                {secondLogoHref ? (
                  <Link
                    href={secondLogoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {secondLogoImage}
                  </Link>
                ) : (
                  secondLogoImage
                )}
              </Box>
            )}

            {/* Desktop nav */}
            {hasMenu && (
              <Box
                component="nav"
                sx={{
                  display: { xs: "none", md: "flex" },
                  alignItems: "center",
                  gap: "23px",
                  marginLeft: "auto",
                }}
              >
                {menuItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => scrollToSection(item.href)}
                    className={styles.navLink}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
                      outline: 'none'
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </Box>
            )}

            {/* Mobile hamburger */}
            {hasMenu && (
              <Box
                sx={{ display: { xs: "flex", md: "none" }, marginLeft: "auto" }}
              >
                <IconButton
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-label="Toggle menu"
                  sx={{ color: "#1E217A" }}
                >
                  {menuOpen ? (
                    // X icon
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M2 2L22 22M22 2L2 22"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  ) : (
                    // Hamburger icon
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <rect
                        y="4"
                        width="24"
                        height="2"
                        rx="1"
                        fill="currentColor"
                      />
                      <rect
                        y="11"
                        width="24"
                        height="2"
                        rx="1"
                        fill="currentColor"
                      />
                      <rect
                        y="18"
                        width="24"
                        height="2"
                        rx="1"
                        fill="currentColor"
                      />
                    </svg>
                  )}
                </IconButton>
              </Box>
            )}
          </div>
        </Container>

        {/* Slide down mobile menu — inside header so it slides from below header */}
        {hasMenu && (
          <Box
            sx={{
              display: { xs: "block", md: "none" },
              position: "absolute",
              top: "100%",
              width: "100%",
              overflow: "hidden",
              maxHeight: menuOpen ? `${menuItems.length * 56}px` : "0px",
              transition: "max-height 0.3s ease",
              backgroundColor: "#fff",
              borderTop: menuOpen ? "1px solid #eee" : "none",
            }}
          >
            <Container sx={{p: '24px 12px'}}>
              {menuItems.map((item, index) => (
                <Box
                  key={item.label}
                  sx={{
                    borderBottom:
                      index < menuItems.length - 1
                        ? "1px solid #f0f0f0"
                        : "none",
                  }}
                >
                  <button
                    onClick={() => {
                      scrollToSection(item.href);
                      setMenuOpen(false); // ← close menu after click
                    }}
                    style={{
                      display: "block",
                      width: "100%",
                      textAlign: "left",
                      padding: "10px",
                      fontSize: "16px",
                      fontWeight: 500,
                      color: "#031621",
                      textDecoration: "none",
                      fontFamily: "var(--font-heading)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    {item.label}
                  </button>
                </Box>
              ))}
            </Container>
          </Box>
        )}
      </header>
    </>
  );
}
