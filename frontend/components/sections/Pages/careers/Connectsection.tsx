import Image from "next/image";
import styles from "./Careers.module.css";
import { Box } from "@mui/material";
import SectionHeader from "@/components/common/SectionHeader";
import Link from "next/link";

const socials = [
  {
    href: "https://www.facebook.com/profile.php?id=61556878509493",
    icon: "/careers/facebook-img.png",
    alt: "Facebook",
  },
  {
    href: "https://www.instagram.com/metaapplyie/",
    icon: "/careers/insta-img.png",
    alt: "Instagram",
  },
  {
    href: "https://www.linkedin.com/company/metaapply/",
    icon: "/careers/linkedin-img.png",
    alt: "LinkedIn",
  },
  {
    href: "https://x.com/MetaApply_Edu",
    icon: "/careers/twitter-img.png",
    alt: "Twitter",
  },
  {
    href: "https://www.youtube.com/@metaapply/",
    icon: "/careers/youtube-img.png",
    alt: "Youtube",
  },
];

export default function ConnectSection() {
  return (
    <Box pt={8}>
      <Box className={styles.platformBox}>
        <SectionHeader title="Let&apos;s" highlight="Connect" mb="0"/>
        <Box className={styles.platforms} mb={2}>
          {socials.map((social) => (
            <Link
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              key={social.alt}
            >
                <Box sx={{height: {xs: 30, sm: 40, md: 50}, width: {xs: 30, sm: 40, md: 50}, position: 'relative'}}>
                    <Image src={social.icon} alt={social.alt} fill style={{objectFit: 'contain'}} />
                </Box>
            </Link>
          ))}
        </Box>
      </Box>
    </Box>
  );
}