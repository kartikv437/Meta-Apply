'use client';

import { Box } from '@mui/material';
import DynamicLeadForm from '@/components/forms/DynamicLeadForm';
import Section from '../common/Section';

type Props = {
  formSchema: any;
  formWidth?: any;
  children: React.ReactNode;
  bgColor?: string;
  alignEnd?: boolean;
  formOffset?: string;
  formTop?: string;
  gap?: any;
  id?: string;
  leftHeight?:string;
};

export default function TwoColumnFormSection({
  formSchema,
  children,
  formWidth,
  bgColor,
  alignEnd = false,
  formOffset = "0px",
  formTop = "0px",
  gap,
  id,
  leftHeight="unset"
}: Props) {
  return (
    <Section
      spacing="lg"
      sx={{
        backgroundColor: bgColor,
        overflow: 'visible',
        px:{xs:2,sm:3, md:0}
      }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            md: '1fr 1fr',
            lg: '1.2fr 1fr',
          },
          gap: gap? gap: { xs: 3, sm: 4, md: 4, lg: 5, xl: 6 },
          alignItems: 'center',
        }}
        className="layoutTwo"
      >
        {/* LEFT */}
        <Box sx={{ minWidth: 0, height: leftHeight }}>
          {children}
        </Box>

        {/* RIGHT — FORM */}
        <Box
          id="form"
          sx={{
            display: "flex",
            justifyContent: {
              xs: "center",
              md: "center",
              lg: alignEnd ? "flex-end" : "center",
              xl: alignEnd ? "flex-end" : "center",
            },
            position: "relative",
            ml: { xs: 0, xl: formOffset },
            mt: { xs: 0, xl: formTop },
            zIndex: 5,
            width: '100%',
            minWidth: 0,
          }}
        >
          <DynamicLeadForm
            key={formSchema.formId}
            schema={formSchema}
            Setwidth={{
              xs: '100%',
              sm: '100%',
              md: '100%',
              lg: '100%',
              xl: "formWidth",
            }}
          />
        </Box>
      </Box>
    </Section>
  );
}