"use client";

import { Box, Button, Tooltip } from "@mui/material";
import Script from "next/script";
import TextsmsIcon from "@mui/icons-material/Textsms";
import Image from "next/image";

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
    };
    CreateWhatsappChatWidget?: (options: Record<string, unknown>) => void;
  }
}

export default function StickyWidgets() {
  const openCalendly = () => {
    if (window.Calendly) {
      window.Calendly.initPopupWidget({
        url: "https://calendly.com/bookings-metaapply/request-a-phone-call",
      });
    }
  };

  return (
    <>
      {/* Calendly assets */}
      <link
        href="https://assets.calendly.com/assets/external/widget.css"
        rel="stylesheet"
      />
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="lazyOnload"
      />

      {/* whatsapp */}
      <Script
        id="wati-whatsapp-widget"
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: `
            var url = 'https://wati-integration-prod-service.clare.ai/v2/watiWidget.js?96277';
            var s = document.createElement('script');
            s.type = 'text/javascript';
            s.async = true;
            s.src = url;
            var options = {
              "enabled": true,
              "chatButtonSetting": {
                "backgroundColor": "#00e785",
                "ctaText": "Chat with us",
                "borderRadius": "25",
                "marginLeft": "0",
                "marginRight": "20",
                "marginBottom": "100",
                "ctaIconWATI": false,
                "position": "right"
              },
              "brandSetting": {
                "brandName": "MetaApply",
                "brandSubTitle": "undefined",
                "brandImg": "https://www.wati.io/wp-content/uploads/2023/04/Wati-logo.svg",
                "welcomeText": "Hi MetaApply, I need guidance.",
                "messageText": "Hi MetaApply, I need guidance.",
                "backgroundColor": "#00e785",
                "ctaText": "Chat with us",
                "borderRadius": "25",
                "autoShow": false,
                "phoneNumber": "919560708184"
              }
            };
            s.onload = function() {
              CreateWhatsappChatWidget(options);
            };
            var x = document.getElementsByTagName('script')[0];
            x.parentNode.insertBefore(s, x);
          `,
        }}
      />

      {/* Calendly */}
      <Box
      className="sticky-widgets"
        style={{
          position: "fixed",
          bottom: "24px",
          right: "20px",
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: "14px",
        }}
      >
        {/* Book 1:1 Counselling button */}
        <Tooltip
          title="Book 1:1 Counselling"
          placement="top"
          arrow
          slotProps={{
            popper: {
              sx: {
                zIndex: 160001601,
              },
            },
            tooltip: {
              sx: {
                backgroundColor: "#fff",
                color: "#000",
                fontSize: "10px",
                fontWeight: 500,
                padding: "5px 12px",
                borderRadius: "16px",
                boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
                bottom: {xs: '-15px', lg: '-10px'},
                right: '20px'
              },
            },
            arrow: {
              sx: {
                color: "transparent",
              },
            },
          }}
        >
          <Button
            onClick={openCalendly}
            className="BookIcon"
            sx={{
              background:
                "none",
              height: { xs: "40px", lg: "52px" },
              width: { xs: "40px", lg: "52px" },
              borderRadius: "50%",
              color: "#fff",
              padding: "0",
              whiteSpace: "nowrap",
              minWidth: "auto",
            }}
          >
            <Box sx={{position: 'relative', height: {xs: 40, lg: 52}, width: {xs: 40, lg: 52}}}>
              <Image src="/Home/Book-1_1-counselling.png" fill alt="Book"/>
            </Box>
            
            
          </Button>
        </Tooltip>
      </Box>
    </>
  );
}
