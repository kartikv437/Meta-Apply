"use client";

import { Box, Container, Typography } from "@mui/material";
import Link from "next/link";

export default function PrivacyPolicyContent() {
    return (
        <>

            <Box
                component="section"
                sx={{
                    py: { xs: 5, md: 7 },
                    px: { xs: 2, sm: 3, md: 0 },
                }}
            >
                <Container
                    maxWidth="lg"
                    sx={{
                        "& p": {
                            fontFamily: "var(--font-body)",
                            fontSize: "16px",
                            lineHeight: "24px",
                            fontWeight: 400,
                            color: "#000",
                            mb: "16px",
                        },

                        "& strong": {
                            fontWeight: 700,
                        },

                        "& h4": {
                            fontFamily: "var(--font-heading)",
                            fontSize: "16px",
                            lineHeight: "30px",
                            fontWeight: 700,
                            color: "#000",
                            mb: "16px",
                            mt: "32px",
                        },

                        "& ul": {
                            mb: "16px",
                            listStyleType: "unset",
                            ml: 4
                        },

                        "& ol": {
                            mb: "16px",
                            listStyleType: "decimal",
                            ml: 4
                        },

                        "& li": {
                            fontFamily: "var(--font-body)",
                            fontSize: "16px",
                            lineHeight: "24px",
                            fontWeight: 400,
                            color: "#000",
                            mb: "0px",
                        },
                    }}
                >
                    <Typography component="p">
                        MetaApply (“we”, “our”, or “us”) is committed to protecting your privacy. This Privacy Policy explains how your personal information is collected, used, and disclosed by MetaApply. It applies to our website www.metaapply.io, its associated subdomains, and our application (collectively, our “Service”).
                    </Typography>

                    <Typography component="p">
                        By accessing or using our Service, you signify that you have read, understood, and agree to our collection, storage, use, and disclosure of your personal information as described in this Privacy Policy and our Terms of Service.
                    </Typography>

                    <Typography component="p">
                        <strong>Definitions and Key Terms</strong>
                    </Typography>

                    <ul>
                        <li><strong>Cookie:</strong> A small piece of data stored by your web browser to remember information about you.</li>
                        <li><strong>Company:</strong> Refers to MetaApply, responsible for your information under this Privacy Policy.</li>
                        <li><strong>Country:</strong> MetaApply is based in Dubai, U.A.E.</li>
                        <li><strong>Customer:</strong> An individual or entity that registers to use MetaApply’s Services.</li>
                        <li><strong>Device:</strong> Any internet-connected device (phone, tablet, computer, etc.).</li>
                        <li><strong>IP Address:</strong> A unique address identifying a device on the Internet.</li>
                        <li><strong>Personnel:</strong> Individuals employed or contracted by MetaApply.</li>
                        <li><strong>Personal Data:</strong> Information that can identify a natural person.</li>
                        <li><strong>Service:</strong> The services provided by MetaApply as described in our terms and platform.</li>
                        <li><strong>Third-Party Service:</strong> Advertisers, partners, and service providers involved in our Service.</li>
                        <li><strong>Website:</strong> Refers to <a href="https://metaapply.io/" target="_blank">www.metaapply.io</a>.</li>
                        <li><strong>You:</strong> The person or entity using our Service.</li>
                    </ul>

                    <Typography component="p">
                        <strong>Information We Automatically Collect</strong>
                    </Typography>

                    <ul>
                        <li>We automatically collect certain data such as:</li>
                        <li>IP address, browser type, and device information</li>
                        <li>Connection details (e.g., login, email address, password, time zone, operating system)</li>
                        <li>Clickstream data, pages viewed, and interactions</li>
                        <li>Cookies and session tracking for analytics, personalization, and security</li>
                    </ul>

                    <Typography component="p">
                        This information is used to improve performance, prevent fraud, and conduct analytics.
                    </Typography>

                    <Typography component="p">
                        <strong>How We Use Your Information</strong>
                    </Typography>

                    <Typography component="p">
                        Your information may be used to:
                    </Typography>

                    <ul>
                        <li>Personalize your experience</li>
                        <li>Improve our services and customer support</li>
                        <li>Process transactions</li>
                        <li>Administer promotions and surveys</li>
                        <li>Send emails and updates</li>
                    </ul>

                    <Typography component="p">
                        <strong>Information from Third Parties</strong>
                    </Typography>

                    <Typography component="p">
                        We may receive data from:
                    </Typography>

                    <ul>
                        <li>Fraud detection services</li>
                        <li>Publicly available social media profiles</li>
                        <li>Advertising and analytics partners</li>
                    </ul>

                    <Typography component="p">
                        <strong>Sharing Information with Third Parties</strong>
                    </Typography>

                    <Typography component="p">
                        We may share your data with:
                    </Typography>

                    <ul>
                        <li>Advertisers and marketing partners</li>
                        <li>Affiliates and business partners</li>
                        <li>Service providers (hosting, payments, support)</li>
                        <li>Legal authorities (if required by law)</li>
                    </ul>

                    <Typography component="p">
                        We do not sell your personal information.
                    </Typography>

                    <Typography component="p">
                        <strong>International Data Transfers</strong>
                    </Typography>

                    <Typography component="p">
                        Your data may be transferred to and processed in countries outside the UAE, including those without equivalent data protection laws. By using our services, you consent to such transfers.
                    </Typography>

                    <Typography component="p">
                        <strong>Data Security</strong>
                    </Typography>

                    <Typography component="p">
                        We use technical, administrative, and physical safeguards to protect your data. However, no system is 100% secure. If applicable law imposes a duty to protect your information, intentional misconduct is the standard for our compliance.
                    </Typography>

                    <Typography component="p">
                        <strong>Your Rights & Choices</strong>
                    </Typography>

                    <Typography component="p">
                        You may:
                    </Typography>

                    <ol>
                        <li>Request access to or correction of your data</li>
                        <li>Change communication preferences</li>
                        <li>Delete your account and associated data</li>
                    </ol>

                    <Typography component="p"><strong>Note:</strong> Data backups may retain uneditable copies. Contact us to exercise your rights.</Typography>

                    <Typography component="p"><strong>Cookies</strong><br/>
                        We use cookies to enhance your browsing experience. You may disable cookies in your browser settings, but some features may not work as intended.
                    </Typography>
                    
                    <Typography component="p"><strong>Third-Party Services &amp; Links</strong><br/>
                        Our Service may contain links or integrate with third-party services (e.g., Facebook Pixel). These have their own privacy policies. We are not responsible for their practices or content.
                    </Typography>
                    
                    <Typography component="p"><strong>Facebook Pixel</strong><br/>
                        This tool helps us analyze ad performance by tracking actions on our site. Data collected is managed in accordance with Facebook’s Privacy Policy.</Typography>
                    
                    <Typography component="p"><strong>GDPR &amp; UAE Data Protection Compliance</strong><br/>
                        We comply with applicable regulations, including:</Typography>
                    
                    <Typography component="p"><strong>UAE Data Protection Law</strong></Typography>
                    
                    <Typography component="p">Applies to data processed in or from the UAE, including by international entities. Permits international transfers under certain conditions.</Typography>
                    
                    <Typography component="p"><strong>General Data Protection Regulation (GDPR)</strong></Typography>
                    
                    <Typography component="p">Applies to users in the EEA. You have the right to:</Typography>
                    
                    <ul>
                        <li>Access, correct, or delete personal data</li>
                        <li>Object to or restrict processing</li>
                        <li>Data portability</li>
                        <li>File complaints with authorities</li>
                    </ul>
                    
                    <Typography component="p">We store personal data securely and provide tools for access, portability, and deletion.</Typography>
                    
                    <Typography component="p"><strong>How Long We Keep Your Data</strong></Typography>
                    
                    <Typography component="p">We retain your data only as long as needed to provide services, comply with legal obligations, or meet business needs. Data is removed or anonymized when no longer required.</Typography>
                    
                    <Typography component="p"><strong>Sale of Business</strong></Typography>
                    
                    <Typography component="p">If MetaApply is involved in a merger, acquisition, or asset sale, your data may be transferred to the new entity, provided they adhere to this Privacy Policy.</Typography>
                    
                    <Typography component="p"><strong>Governing Law</strong></Typography>
                    
                    <Typography component="p">This policy and any disputes shall be governed by the laws of Dubai, U.A.E.</Typography>
                    
                    <Typography component="p"><strong>Your Consent</strong></Typography>
                    
                    <Typography component="p">By using our site or services, registering an account, or making a purchase, you consent to this Privacy Policy. When you voluntarily send us electronic mail or fill out a form, we will keep a record of this information so that we can respond to you.
                        <br/>We only collect information from you when you register on our site or fill out a form. When filling out a form, you may be asked to enter your name, email address, or phone number. You may, however, visit our site anonymously. In case you have submitted your personal information and contact details, we reserve the right to Call, SMS, Email, or WhatsApp about our products and offers, even if your number has DND activated on it.</Typography>
                    
                    <Typography component="p"><strong>Student Lead Consent Clause</strong></Typography>
                    
                    <Typography component="p">By providing your personal information through any of our forms, applications, or communication channels, you expressly consent to MetaApply | IE and its authorized representatives collecting, storing, and using your information for the purpose of providing educational services, updates, offers, and other relevant communications. This may include contacting you via Email, SMS, WhatsApp, or phone calls, even if your number is registered on Do Not Disturb (DND) or National Do Not Call (NDNC) registries.</Typography>
                    
                    <Typography component="p">Your consent enables us to:</Typography>
                    
                    <ul>
                        <li>Respond to your inquiries or application requests.</li>
                        <li>Share updates related to courses, universities, deadlines, and related opportunities.</li>
                        <li>Send informational or promotional materials relevant to your interests.</li>
                    </ul>
                    
                    <Typography component="p">We are committed to protecting your privacy and ensuring transparency in how your data is used. You may withdraw your consent or opt out of communications at any time by following the unsubscribe instructions provided in our messages or by contacting us directly.
                        <br/>For more information on how we handle your data, please refer to the other sections of this Privacy Policy.</Typography>
                    
                    <Typography component="p"><strong>Changes to this Privacy Policy</strong></Typography>
                    
                    <Typography component="p">We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date.</Typography>
                    
                    <Typography component="p"><strong>Contact Us</strong></Typography>
                    
                    <Typography component="p"><strong>Head Office Address</strong></Typography>
                    
                    <Typography component="p">META APPLY L.L.C-FZ, Business<br/>
                        Center 1, M Floor, The Meydan Hotel<br/>
                        Nad Al Sheba, Dubai, U.A.E</Typography>
                    
                    <Typography component="p">connect@metaapply.io<br/>
                        +97156 2022750</Typography>
                    
                    <Typography component="p"><strong>Regional Office</strong></Typography>
                    
                    <Typography component="p">3rd Floor Plot No.A-67, Sector-64, Noida,<br/>
                        Gautam Buddh Nagar, Uttar Pradesh – 201301, India</Typography>
                    
                    <Typography component="p">+91 9560708184</Typography>
                    
                    <Typography component="p"><strong>Don’t hesitate to contact us if you have any questions.</strong></Typography>
                </Container>
            </Box>
        </>
    );
}