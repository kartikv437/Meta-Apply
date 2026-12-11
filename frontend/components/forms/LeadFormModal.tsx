"use client";

import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import { useState } from "react";
import CountryGuideSuccess from "./CountryGuideSuccess";
import CloseIcon from "@mui/icons-material/Close";
import DynamicLeadForm, { FormSchema } from "./DynamicLeadForm";
import { useEffect } from "react";
import FormSuccess from "./FormSuccess";

type Props = {
  open: boolean;
  onClose: () => void;
  schema: FormSchema;
  width?: number | string;
};

export default function LeadFormModal({
  open,
  onClose,
  schema,
  width = 450,
}: Props) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setSubmitted(false);
    }
  }, [schema.formId, open]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      // disableScrollLock
      PaperProps={{
        sx: {
          borderRadius: "16px",
          overflow: "visible",
          maxWidth: {xs: 'calc(100% - 20px)', sm: 'calc(100% - 64px)'}
        },
      }}
    >
      <DialogContent
        sx={{
          p: 0,
          position: "relative",
          borderRadius: "16px"
        }}
      >
        {/* Close Button */}
        <IconButton
          onClick={onClose}
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            zIndex: 10,
          }}
        >
          {" "}
          <CloseIcon />{" "}
        </IconButton>
        {/* Form */}
        <Box>
          {submitted ? (
            schema.pdfUrl ? (
              <CountryGuideSuccess pdfUrl={schema.pdfUrl || ""} />
            ) : (
              <FormSuccess />
            )
          ) : (
            <DynamicLeadForm
              key={open ? schema.formId : "closed"}
              schema={schema}
              Setwidth={width}
              boxShadow={false}
              borderRadius={false}
              disableRedirect={true}
              onSuccess={() => {
                setSubmitted(true);
              }}
            />
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
}
