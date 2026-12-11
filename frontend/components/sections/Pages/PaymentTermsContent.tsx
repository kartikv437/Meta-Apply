"use client";

import { Box, Container, Typography } from "@mui/material";
import Link from "next/link";

export default function PaymentTermsContent() {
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
                            typography: "body05",
                            lineHeight: "24px",
                            fontWeight: 400,
                            color: "#000",
                            mb: "16px",
                        },

                        "& strong": {
                            fontWeight: 700,
                        },

                        "& h4": {
                            typography: "heading14",
                            lineHeight: "30px",
                            fontWeight: 700,
                            color: "#000",
                            mb: "16px",
                            mt: "32px",
                        },

                        "& ul": {
                            mb: "16px",
                        },

                        "& li": {
                            typography: "body05",
                            lineHeight: "24px",
                            fontWeight: 400,
                            color: "#000",
                            mb: "6px",
                        },
                    }}
                >
                    <Typography
                        variant="heading14"
                        component="h4"
                        sx={{
                            mt: "0 !important",
                        }}
                    >
                        Payment Terms & Conditions
                    </Typography>

                    <Typography variant="body05" component="p">
                        To make payments for any programme or purchase
                        marketing services or products offered by MetaApply
                        through the Platform, internet access and a valid
                        accepted payment method ("Payment Method") at sign-up
                        are essential.
                        MetaApply, in compliance with Reserve Bank of India
                        (RBI) regulations, does not retain credit card
                        information; instead, it has partnered with payment
                        gateways for transaction processing.
                        By using a third-party payment provider, you agree to
                        adhere to their terms. If MetaApply's third-party
                        payment provider stores any information, MetaApply is
                        not liable for such storage, and it is at your
                        discretion to allow or disallow such information
                        storage.
                        MetaApply is not responsible for any loss of
                        information or losses incurred due to the use of such
                        information, and it will not reimburse or make good
                        such losses.
                        Additionally, you agree to pay applicable fees for
                        payments made through the Platform.
                    </Typography>

                    <Typography variant="body05" component="p">
                        MetaApply does not require you to make payments for any
                        purpose in any individual's bank account.
                        Any payments for any purpose, including applications,
                        deposits, tuition fee payments, or to purchase of any
                        marketing service packages offered by MetaApply, must
                        be made through the official MetaApply payment
                        channels.
                    </Typography>

                    <Typography variant="body05" component="p">
                        MetaApply and its representatives will not request OTP
                        or other authentication-related information for any
                        purpose.
                        Caution is advised during payments and financial
                        transactions.
                    </Typography>

                    <Typography
                        variant="heading14"
                        component="h4"
                        sx={{
                            mt: "0 !important",
                        }}
                    >
                        Company Details
                    </Typography>

                    <Box
                        component="ul"
                        sx={{
                            "& li": {
                                mb: 0,
                            },
                        }}
                    >
                        <li>
                            UAE License Number –
                            2202032.01
                        </li>

                        <li>
                            Company Name –
                            META APPLY L.L.C-FZ
                        </li>

                        <li>
                            Company Type –
                            Limited Liability Company
                        </li>

                        <li>
                            Company Address –
                            Business Center 1, M Floor, The Meydan Hotel,
                            Nad AI Sheba, Dubai, U.A.E.
                        </li>
                    </Box>

                    <Typography
                        variant="heading14"
                        component="h4"
                        sx={{
                            mt: "0 !important",
                        }}
                    >
                        Refund Policy
                    </Typography>

                    <Typography variant="body05" component="p">
                        In case of any breach of service or contract, fraud
                        committed by one of our experts/agents/associates at
                        MetaApply, we will offer you full refund.
                        Also, in such cases we will take strict action against
                        the expert, including issuing an immediate refund.
                        However, refund requests based on a 'change of mind',
                        shall not be covered under our Refund policy.
                        Programme cancellation follows the refund policy, with
                        specific terms for each programme.
                        All products are sold 'as is.' If you wish to change
                        your purchase/service, you may contact us within 30
                        days from the purchase date.
                    </Typography>

                    <Typography variant="body05" component="p">
                        Failure to pay the applicable Programme fee may lead to
                        the withdrawal of access to the Programme.
                        Depending on transaction location, payment method, and
                        currency, foreign exchange fees or rates may apply.
                        MetaApply supports all payment methods, currencies, or
                        locations.
                        Applicable taxes are calculated based on billing
                        information provided during enrolment/purchase.
                    </Typography>
                </Container>
            </Box>
        </>
    );
}