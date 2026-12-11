import Image from "next/image";
import styles from "./Careers.module.css";
import StrengthSection from "./Strengthsection";
import ConnectSection from "./Connectsection";
import Section from "@/components/common/Section";

export default function StrengthConnectWrap() {
    return (
        <Section spacing="md" component='div' className={styles.pinkBg}>
            <StrengthSection />
            <ConnectSection />
        </Section>
    );
}