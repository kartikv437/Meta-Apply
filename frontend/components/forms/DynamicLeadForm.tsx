"use client";

import { useState, useEffect, useRef } from "react";
import { ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  TextField,
  MenuItem,
  Button,
  CircularProgress,
  Alert,
  Box,
  Checkbox,
  FormControlLabel,
  Typography,
  FormControl,
  InputLabel,
  Select,
  ListItemText,
} from "@mui/material";
import ReCAPTCHA from "react-google-recaptcha";
import { useCountries } from "@/hooks/useCountries";
import { useStates } from "@/hooks/useStates";
import NextLink from "next/link";
import { Link as MuiLink } from "@mui/material";
import { useOtp } from "@/hooks/useOtp";
import CheckBoxIcon from "@mui/icons-material/CheckBox";

export interface FormField {
  name: string;
  type:
    | "text"
    | "email"
    | "phone"
    | "select"
    | "multiselect"
    | "textarea"
    | "country"
    | "state"
    | "checkbox"
    | "budget";
  lsKey: string;
  placeholder?: string;
  required?: boolean;
  multiple?: boolean;
  transformValue?: (value: any) => string;
  options?: { label: string; value: string }[];
  phonePrefix?: string;
  defaultChecked?: boolean;
  label?: string;
  sendToLSQ?: boolean;
  fullWidth?: boolean;
  showWhen?: {
    field: string;
    value: string;
  };
}

export interface FormSchema {
  formId: string;
  submitLabel?: string;
  fields: FormField[];
  extraPayload?: Record<string, string>;
  pdfUrl?: string;
  fixedCountryId?: number;
  fixedPhoneCode?: boolean;
  fixedPhoneCodeValue?: string; 
  redirectUrl?: string;
}

interface Props {
  schema: FormSchema;
  onSuccess?: () => void;
  Setwidth?: any;
  boxShadow?: boolean;
  borderRadius?: boolean;
  showTitle?: boolean;
  disableRedirect?: boolean;
  successContent?: React.ReactNode;
  gridLayout?: boolean;
}

type FieldWrapperProps = {
  name: string;
  children: ReactNode;
  error?: string;
  fullWidth?: boolean;
};

const FieldWrapper = ({
  name,
  children,
  error,
  fullWidth,
}: FieldWrapperProps) => {
  const hasError = !!error;

  return (
    <Box
      sx={{
        position: "relative",
        pb: hasError ? "16px" : 0,
        gridColumn: fullWidth
          ? {
              xs: "1",
              md: "1 / -1",
            }
          : "auto",
      }}
    >
      {children}

      {hasError && (
        <Box
          sx={{
            position: "absolute",
            bottom: "0",
            left: 0,
            fontSize: 10,
            color: "error.main",
            lineHeight: "16px",
            fontFamily: "var(--font-body)",
          }}
        >
          {error}
        </Box>
      )}
    </Box>
  );
};

export default function DynamicLeadForm({
  schema,
  onSuccess,
  disableRedirect = false,
  successContent,
  Setwidth,
  boxShadow = true,
  borderRadius = true,
  showTitle = true,
  gridLayout,
}: Props) {
  const router = useRouter();
  const recaptchaRef = useRef<ReCAPTCHA>(null); // 👈 added

  const [values, setValues] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {
      phoneCode: schema.fixedPhoneCodeValue ?? "91",
      budgetCurrency: "₹ (INR)",
    };

    schema.fields.forEach((field) => {
      if (field.type === "checkbox") {
        initial[field.name] = field.defaultChecked ? "Consent Accepted" : "";
      }
    });

    return initial;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [pageUrl, setPageUrl] = useState("");
  const [utmParams, setUtmParams] = useState({
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
  });
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null); //  added
  const [recaptchaError, setRecaptchaError] = useState<string | null>(null); //  added
  const [timer, setTimer] = useState(0);

  // OTP
  const {
    otp,
    setOtp,
    otpSent,
    otpVerified,
    loading: otpLoading,
    error: otpError,
    sendOtp,
    verifyOtp,
    resendOtp,
    resetOtp,
  } = useOtp();
  const isIndia = values["phoneCode"] === "91";

  const selectedCountryId = values["country"]
    ? Number(values["country"])
    : null;

  const { countries, loading: countriesLoading } = useCountries();
  const { states, loading: statesLoading } = useStates(selectedCountryId);

  useEffect(() => {
    if (schema.fixedCountryId && !values.country && countries.length) {
      const india = countries.find((c) => c.id === schema.fixedCountryId);

      setValues((prev) => ({
        ...prev,
        country: String(schema.fixedCountryId),
        phoneCode: india ? String(india.phone_code) : "91",
      }));
    }
  }, [schema.fixedCountryId, countries]);

  const selectedCountry = countries.find((c) => c.id === selectedCountryId);
  const selectedState = states.find((s) => s.id === Number(values["state"]));

  // FOr MetaLeadSource URL
  useEffect(() => {
    const url = new URL(window.location.href);

    setPageUrl(window.location.href);

    setUtmParams({
      utm_source: url.searchParams.get("utm_source") || "",

      utm_medium: url.searchParams.get("utm_medium") || "",

      utm_campaign: url.searchParams.get("utm_campaign") || "",
    });
  }, []);

  // for otp timer
  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  // Auto verify OTP
  useEffect(() => {
    if (otp.length === 4 && isIndia && otpSent && !otpVerified) {
      verifyOtp(values["phone"]);
    }
  }, [otp]);

  // seterror remove when otp is verifies
  useEffect(() => {
    if (otpVerified) {
      setFieldErrors((prev) => {
        if (!prev["phone"]) return prev;

        const updated = { ...prev };
        delete updated["phone"];
        return updated;
      });

      setError(null);
    }
  }, [otpVerified]);

  // ── Handle Change ──────────────────────────────────────────────────────────

  const handleChange = (name: string, value: string) => {
    setValues((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === "country") {
        updated["state"] = "";
        const country = countries.find((c) => c.id === Number(value));
        if (country) updated["phoneCode"] = String(country.phone_code);
      }
      return updated;
    });

    // Clear field error on change without causing infinite loop
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const updated = { ...prev };
      delete updated[name];
      return updated;
    });

    if (name === "country") {
      resetOtp();

      //  clear phone + OTP related errors when country changes
      setFieldErrors((prev) => {
        const updated = { ...prev };
        delete updated["phone"];
        return updated;
      });

      setError(null); // optional: clears top-level error
    }

    if (name === "phone") {
      resetOtp();
    }
  };

  // ── Validation ─────────────────────────────────────────────────────────────

  const validate = (): Record<string, string> => {
    const errors: Record<string, string> = {};

    schema.fields.forEach((field) => {

      if (
        field.showWhen &&
        values[field.showWhen.field] !== field.showWhen.value
      ) {
        return;
      }
      // ✅ Always coerce to string before trim — fixes "trim is not a function"
      // because country/state store numeric IDs not strings
      const value = String(values[field.name] ?? "").trim();
      const label = field.placeholder?.replace("*", "").trim() ?? field.name;

      if (field.type === "multiselect" && !values[field.name]) {
        errors[field.name] = `${label} is required`;

        return;
      }

      // Required checks
      if (field.required && !value) {
        errors[field.name] = `${label} is required`;
        return;
      }

      if (field.type === "budget") {
        if (!(values["budget"] ?? "").trim()) {
          errors[field.name] = "Budget is required";
        }
        return;
      }

      if (!value) return;

      // Email validation
      if (field.type === "email") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value))
          errors[field.name] = "Enter a valid email address";
      }

      // Phone validation — digits only, 7–12 digits
      if (field.type === "phone") {
        const digits = value.replace(/\D/g, "");

        if (values["phoneCode"] === "91") {
          if (digits.length < 10) {
            errors[field.name] = "Enter valid 10-digit mobile number";
          } else if (digits.length > 10) {
            errors[field.name] = "Mobile number cannot exceed 10 digits";
          } else if (
            values["phoneCode"] === "91" &&
            (!otpSent || !otpVerified)
          ) {
            errors[field.name] = "Please verify your mobile number first";
          }
        } else {
          if (digits.length < 7 || digits.length > 14) {
            errors[field.name] = "Enter valid phone number";
          }
        }
      }

      // Name validation
      if (field.type === "text" && field.name === "fullName") {
        if (value.length < 2)
          errors[field.name] = "Name must be at least 2 characters";
        else if (!/^[a-zA-Z\s'-]+$/.test(value))
          errors[field.name] =
            "Name can only contain letters, spaces, hyphens and apostrophes";
      }

      // Checkbox validaion
      if (field.type === "checkbox") {
        if (field.required && !values[field.name]) {
          errors[field.name] = "This field is required";
        }
      }
    });

    return errors;
  };

  // ── Submit ─────────────────────────────────────────────────────────────────

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setRecaptchaError(null); //  added

    // Run validations — show field errors and stop
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    if (isIndia && (!otpSent || !otpVerified)) {
      setError("Please verify your mobile number first.");
      return;
    }

    //  reCAPTCHA check
    if (!recaptchaToken) {
      setRecaptchaError("Please complete the reCAPTCHA verification.");
      return;
    }

    setFieldErrors({});
    setLoading(true);

    const code = values["phoneCode"] ? `+${values["phoneCode"]}` : "+91";

    const attributes = [
      //  Dynamic form fields
      ...schema.fields
        .filter((field) => {
          if (field.sendToLSQ === false) return false;

          if (
            field.showWhen &&
            values[field.showWhen.field] !== field.showWhen.value
          ) {
            return false;
          }

          return true;
        })
        .map((field) => {
          let value = values[field.name] ?? "";

          if (field.type === "budget") {
            value = `${values["budgetCurrency"] || ""} ${values["budget"] || ""}`;
          }

          if (field.type === "country" && selectedCountry)
            value = selectedCountry.country_name;

          if (field.type === "state" && selectedState)
            value = selectedState.state_name;

          if (field.type === "phone")
            value = `${code}-${values[field.name] ?? ""}`;

          return { Attribute: field.lsKey, Value: value };
        }),

      //  Page URL (dynamic)
      {
        Attribute: "mx_Meta_Lead_Source_URL",
        Value: pageUrl,
      },

      {
        Attribute: "SearchBy",
        Value: "Phone",
      },

      {
        Attribute: "Source",
        Value:
          schema.extraPayload?.Source ||
          utmParams.utm_source ||
          "Organic Website",
      },

      {
        Attribute: "SourceMedium",
        Value: utmParams.utm_medium || "",
      },

      {
        Attribute: "SourceCampaign",
        Value: utmParams.utm_campaign || "",
      },

      {
        Attribute: "mx_utm_source",
        Value: utmParams.utm_source || "",
      },

      {
        Attribute: "mx_utm_medium",
        Value: utmParams.utm_medium || "",
      },

      {
        Attribute: "mx_utm_campaign",
        Value: utmParams.utm_campaign || "",
      },

      //  Extra payload (dynamic per page)
      ...(schema.extraPayload
        ? Object.entries(schema.extraPayload).map(([key, value]) => ({
            Attribute: key,
            Value: value,
          }))
        : []),
    ];

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ attributes, recaptchaToken }), //  added recaptchaToken
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.error?.toLowerCase().includes("email already exists")) {
          setSubmitted(true);
          onSuccess?.();
          if (!disableRedirect) {
            router.push(schema.redirectUrl ?? "/thankyou");
          }
          return;
        }
        
        //  Shows actual LSQ error e.g. "Lead with same email already exists"
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setSubmitted(true);
      onSuccess?.();
      if (!disableRedirect) {
        router.push(schema.redirectUrl ?? "/thankyou");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
      recaptchaRef.current?.reset(); //  reset captcha after submit
      setRecaptchaToken(null); //  clear token
    }
  };

  // Common props generator
  const getCommonProps = (field: FormField) => {
    const id = `field-${field.name}`;

    return {
      id,
      name: field.name, // ✅ important for autofill
      fullWidth: true,
      required: field.required,
      label: field.placeholder?.replace("*", "").trim(),
      value: values[field.name] ?? "",
      onChange: (e: any) => handleChange(field.name, e.target.value),
      error: !!fieldErrors[field.name],
      size: "small" as const,

      sx: {
        "& .MuiOutlinedInput-root": {
          borderRadius: "8px",
          "& fieldset": {
            borderColor: "#D0D0D0",
          },
          "&:hover fieldset": {
            borderColor: "gray.500",
          },
          "&.Mui-focused fieldset": {
            borderColor: "gray.500",
            borderWidth: "1.5px",
            color: "gray.500",
          },
        },
        "& .MuiInputBase-input": {
          fontSize: "12px",
          fontFamily: "var(--font-body)",
          color: "gray.800",
          padding: "10px 16px",
        },
        "& .MuiInputLabel-root": {
          fontSize: "12px",
          fontFamily: "var(--font-body)",
          color: "gray.600",
        },
      },
    };
  };

  //  Reusable Select Field
  const renderSelect = (
    field: FormField,
    options: { label: string; value: any }[],
    disabled?: boolean,
    placeholder?: string,
  ) => {
    const commonProps = getCommonProps(field);

    return (
      <FieldWrapper
        key={field.name}
        name={field.name}
        error={fieldErrors[field.name]}
        fullWidth={field.fullWidth}
      >
        <TextField
          {...commonProps}
          select
          disabled={disabled}
          sx={{
            ...commonProps.sx,

            "& .MuiOutlinedInput-root": {
              ...commonProps.sx?.["& .MuiOutlinedInput-root"],
              height: "37.25px",
              display: "flex",
              alignItems: "center",
            },

            "& .MuiSelect-select": {
              display: "flex",
              alignItems: "center",
              padding: "10px 12px",
            },
          }}
          slotProps={{
            select: {
              MenuProps: {
                PaperProps: { sx: { maxHeight: 250, borderRadius: 2 } },
              },
            },
          }}
        >
          <MenuItem value="" disabled>
            <Typography variant="body07">
              {placeholder || field.placeholder}
            </Typography>
          </MenuItem>

          {options.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              <Typography variant="body07">{opt.label}</Typography>
            </MenuItem>
          ))}
        </TextField>
      </FieldWrapper>
    );
  };

  const wrap = (field: FormField, child: ReactNode) => (
    <FieldWrapper
      key={field.name}
      name={field.name}
      error={fieldErrors[field.name]}
      fullWidth={field.fullWidth}
    >
      {child}
    </FieldWrapper>
  );

  // ── Render ─────────────────────────────────────────────────────────────────

  if (submitted && successContent) {
    return <>{successContent}</>;
  }

  return (
    <Box
      sx={{
        boxShadow: boxShadow ? "0px 20px 38px 0px #9C9C9C80" : "none",
        borderRadius: borderRadius ? "16px" : 0,
        backgroundColor: "common.white",
        px: {xs: 2.5, sm: 4},
        pt: {xs: 2, sm: 3},
        pb: {xs: 3, sm: 4},
        width: {xs: '100%', sm: Setwidth},
      }}
      className="formWrapp"
    >
      <Typography
        variant="heading12"
        component="h5"
        sx={{
          textAlign: "center",
          mb: 2.5,
          display: showTitle ? "block" : "none",
        }}
      >
        {schema.submitLabel ?? "Enquire Now"}
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        sx={{
          display: gridLayout ? "grid" : "flex",
          flexDirection: gridLayout ? undefined : "column",

          gridTemplateColumns: gridLayout
            ? {
                xs: "1fr",
                lg: "1fr 1fr",
              }
            : undefined,

          gap: 1.8,
        }}
      >
        {schema.fields.map((field) => {
          if (
            field.showWhen &&
            values[field.showWhen.field] !== field.showWhen.value
          ) {
            return null;
          }
          
          if (field.type === "checkbox") return null;

          // COUNTRY
          if (field.type === "country") {
            if (schema.fixedCountryId) {
              return null;
            }

            return renderSelect(
              field,
              countries.map((c) => ({
                label: c.country_name,
                value: c.id,
              })),
              countriesLoading,
              countriesLoading ? "Loading countries..." : field.placeholder,
            );
          }

          // STATE
          if (field.type === "state") {
            return renderSelect(
              field,
              states.map((s) => ({ label: s.state_name, value: s.id })),
              !selectedCountryId || statesLoading,
              statesLoading
                ? "Loading states..."
                : !selectedCountryId
                  ? "Select Country first"
                  : field.placeholder,
            );
          }

          // PHONE
          if (field.type === "phone") {
            const showSendOtp =
              isIndia && !otpSent && values["phone"]?.length === 10;

            return wrap(
              field,
              <Box>
                <Box sx={{ display: "flex", gap: 0, alignItems: "center" }}>
                  <TextField
                    select
                    value={values["phoneCode"] ?? "91"}
                    onChange={(e) => handleChange("phoneCode", e.target.value)}
                    size="small"
                    disabled={otpVerified || !!schema.fixedPhoneCode}
                    sx={{
                      width: "100px",
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "8px 0 0 8px",
                        fontSize: "12px",
                        color: "gray.800",
                        height: "37.25px",
                        "& fieldset": {
                          borderColor: "#D0D0D0",
                          borderRight: "none",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "gray.500",
                          borderWidth: "1.5px",
                          color: "gray.500",
                        },
                      },
                      ...(schema.fixedPhoneCode && {
                        "& .MuiSelect-icon": { display: "none" },
                        "& .MuiOutlinedInput-root": {
                          backgroundColor: "transparent",
                          border: 'none',
                          fontSize: '12px',
                          height: '37.25px',
                          color: '#554E4E',
                          borderRadius: '8px 0 0 8px'
                        },
                      }),
                    }}
                    slotProps={{ select: { native: true } }}
                  >
                    {countries.map((c) => (
                      <option key={c.id} value={c.phone_code}>
                        +{c.phone_code}
                      </option>
                    ))}
                  </TextField>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      position: "relative",
                      width: "100%",
                    }}
                  >
                    <TextField
                      {...getCommonProps(field)}
                      disabled={otpVerified}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");
                        if (values["phoneCode"] === "91") {
                          if (val.length <= 10) handleChange(field.name, val);
                        } else {
                          if (val.length <= 14) handleChange(field.name, val);
                        }
                      }}
                      sx={{
                        ...getCommonProps(field).sx,
                        "& .MuiOutlinedInput-root": {
                          ...getCommonProps(field).sx[
                            "& .MuiOutlinedInput-root"
                          ],
                          borderRadius: "0 8px 8px 0",
                        },
                      }}
                    />

                    {/* ✅ Send OTP Button (INLINE) */}
                    {showSendOtp && (
                      <Button
                        size="small"
                        onClick={async () => {
                          await sendOtp(values["phone"]);
                          setTimer(60);
                        }}
                        sx={{
                          ml: 1,
                          position: "absolute",
                          right: 8,
                          fontSize: "12px",
                          padding: "1px",
                          borderRadius: "6px",
                          background: "#0066ff10",
                          color: "blueSelected",
                          fontWeight: 500,
                        }}
                      >
                        Get OTP
                      </Button>
                    )}
                  </Box>
                </Box>

                {/* ✅ OTP INPUT */}
                {isIndia && otpSent && !otpVerified && (
                  <Box mt={1}>
                    <Box display="flex" gap={1}>
                      {[0, 1, 2, 3].map((i) => (
                        <TextField
                          key={i}
                          id={`otp-${i}`}
                          value={otp[i] || ""}
                          onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, "");
                            if (!val) return;

                            const newOtp = otp.split("");
                            newOtp[i] = val;
                            setOtp(newOtp.join(""));

                            document.getElementById(`otp-${i + 1}`)?.focus();
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Backspace") {
                              const newOtp = otp.split("");
                              newOtp[i] = "";
                              setOtp(newOtp.join(""));
                              document.getElementById(`otp-${i - 1}`)?.focus();
                            }
                          }}
                          inputProps={{ maxLength: 1 }}
                          sx={{
                            width: "25%",
                            "& .MuiOutlinedInput-root": {
                              borderRadius: "8px",
                              height: "37.25px",
                              fontSize: "12px",
                              color: "gray.800",
                            },
                            "&.Mui-focused fieldset": {
                              borderColor: "gray.500",
                              borderWidth: "1.5px",
                            },
                            "& fieldset": {
                              borderColor: "#D0D0D0",
                            },
                            "& .MuiInputBase-input": {
                              padding: "8px",
                              textAlign: "center",
                            },
                          }}
                        />
                      ))}
                    </Box>

                    {/* Timer / Resend */}
                    {timer > 0 ? (
                      <Typography
                        variant="body08"
                        mt={1}
                        sx={{ color: "error.main" }}
                      >
                        Resend OTP in {timer}s
                      </Typography>
                    ) : (
                      <Button
                        size="small"
                        onClick={async () => {
                          await sendOtp(values["phone"]);
                          setTimer(60);
                        }}
                        sx={{
                          ml: 1,
                          position: "absolute",
                          bottom: "0",
                          background: "#0066ff10",
                          color: "blueSelected",
                          right: 0,
                          fontSize: "12px",
                          borderRadius: "4px",
                          fontWeight: 500,
                          py: "1px",
                          px: "5px",
                          lineHeight: "16px",
                        }}
                      >
                        Resend OTP
                      </Button>
                    )}

                    {otpError && (
                      <Typography color="error" variant="body08" component="p">
                        {otpError}
                      </Typography>
                    )}
                  </Box>
                )}

                {/* ✅ Verified UI */}
                {otpVerified && (
                  <Typography
                    color="green"
                    fontSize={12}
                    mt={1}
                    sx={{ display: "flex", alignItems: "center", gap: "2px" }}
                  >
                    <CheckBoxIcon sx={{ fontSize: "12px" }} />
                    OTP Verified
                  </Typography>
                )}
              </Box>,
            );
          }

          // SELECT
          if (field.type === "select") {
            return renderSelect(field, field.options || []);
          }

          if (field.type === "multiselect") {
            return wrap(
              field,
              <FormControl
                fullWidth
                size="small"
                error={!!fieldErrors[field.name]}
              >
                <InputLabel
                  id={`${field.name}-label`}
                  sx={{
                    fontSize: "12px",
                    fontFamily: "var(--font-body)",
                    color: "#7E7878",
                    lineHeight: "normal",

                    "&.Mui-focused": {
                      color: "primary.main",
                    },
                  }}
                >
                  {field.placeholder}
                </InputLabel>

                <Select
                  labelId={`${field.name}-label`}
                  label={field.placeholder}
                  multiple
                  value={
                    values[field.name] ? values[field.name].split(", ") : []
                  }
                  onChange={(e) => {
                    const selectedValues = e.target.value as string[];

                    handleChange(field.name, selectedValues.join(", "));
                  }}
                  renderValue={(selected) => (
                    <Typography
                      variant="body07"
                      sx={{
                        color: "#554E4E",
                        fontFamily: "var(--font-body)",
                        lineHeight: "normal",
                      }}
                    >
                      {(selected as string[]).join(", ")}
                    </Typography>
                  )}
                  sx={{
                    borderRadius: "8px",
                    height: "38px",
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                      borderColor: "gray.500",
                    },

                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      borderColor: "gray.500",
                      borderWidth: "1.5px",
                    },

                    "& .MuiSelect-select": {
                      fontSize: "12px",
                      padding: "10px 12px",
                      minHeight: "unset !important",
                    },
                  }}
                >
                  {field.options?.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      <Checkbox
                        size="small"
                        checked={
                          values[field.name]
                            ?.split(", ")
                            .includes(option.value) || false
                        }
                        sx={{
                          p: "2px",
                          pr: "4px",
                          color: "#9A9A9A",
                          "&.Mui-checked": {
                            color: "primary.main",
                          },
                        }}
                      />

                      <ListItemText
                        primary={option.label}
                        primaryTypographyProps={{
                          fontSize: "12px",
                          fontFamily: "var(--font-body)",
                          color: "text.primary",
                        }}
                      />
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>,
            );
          }

          if (field.type === "budget") {
            const budgetProps = getCommonProps(field);
            return wrap(
              field,
              <Box>
                <Box
                  sx={{
                    display: "flex",
                    gap: 0,
                    alignItems: "center",
                  }}
                >
                  <TextField
                    select
                    value={values["budgetCurrency"] ?? "₹ (INR)"}
                    onChange={(e) => handleChange("budgetCurrency", e.target.value)}
                    size="small"
                    sx={{
                      width: "120px",
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "8px 0 0 8px",
                        fontSize: "12px",
                        color: "gray.800",
                        height: "37.25px",
                        "& fieldset": {
                          borderColor: "#D0D0D0",
                          borderRight: "none",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "gray.500",
                          borderWidth: "1.5px",
                        },
                      },
                    }}
                  >
                    {[
                      "$ (USD)",
                      "₹ (INR)",
                      "€ (EUR)",
                      "£ (GBP)",
                      "C$ (CAD)",
                      "A$ (AUD)",
                      "د.إ (AED)",
                      "S$ (SGD)",
                      "NZ$ (NZD)",
                      "RM (MYR)",
                      "₣ (CHF)",
                    ].map((currency) => (
                      <MenuItem key={currency} value={currency}>
                        <Typography variant="body07">{currency}</Typography>
                      </MenuItem>
                    ))}
                  </TextField>
                  

                  <TextField
                    {...budgetProps}
                    value={values["budget"] ?? ""}
                    onChange={(e) =>
                      handleChange(
                        "budget",
                        e.target.value.replace(/[^\d]/g, "")
                      )
                    }
                    placeholder={field.placeholder}
                    size="small"
                    fullWidth
                    sx={{
                      ...budgetProps.sx,

                      "& .MuiOutlinedInput-root": {
                        ...budgetProps.sx["& .MuiOutlinedInput-root"],
                        borderRadius: "0 8px 8px 0",
                        height: "37.25px",
                      },

                      "& .MuiInputBase-input": {
                        ...budgetProps.sx["& .MuiOutlinedInput-root"],
                        padding: "10px 16px",
                      },
                    }}
                  />
                </Box>
              </Box>
            );
          }

          // TEXTAREA
          if (field.type === "textarea") {
            return wrap(
              field,
              <TextField
                {...getCommonProps(field)}
                multiline
                minRows={1}
                sx={{
                  ...getCommonProps(field).sx,

                  "& .MuiOutlinedInput-root": {
                    ...getCommonProps(field).sx?.["& .MuiOutlinedInput-root"],
                    alignItems: "flex-start",
                  },

                  "& .MuiInputBase-input": {
                    ...getCommonProps(field).sx?.["& .MuiInputBase-input"],
                    height: "50px !important",
                    overflow: "auto !important",
                    p: 0,
                  },
                }}
              />,
            );
          }

          // TEXT / EMAIL (default)
          return wrap(
            field,
            <TextField {...getCommonProps(field)} type={field.type} />,
          );
        })}

        {schema.fields.map((field) => {
          if (field.type !== "checkbox") return null;

          return (
            <Box
              key={field.name}
              sx={{
                position: "relative",
                gridColumn: {
                  xs: "1",
                  md: "1 / -1",
                },
              }}
            >
              <FormControlLabel
                sx={{ ml: 0 }}
                control={
                  <Checkbox
                    id={`field-${field.name}`}
                    name={field.name}
                    checked={values[field.name] === "Consent Accepted"}
                    onChange={(e) =>
                      handleChange(
                        field.name,
                        e.target.checked ? "Consent Accepted" : "",
                      )
                    }
                    size="small"
                    sx={{
                      height: 18,
                      width: 18,
                      p: 0,
                      mr: 1,
                      mb: "auto",
                      color: "#C2C2C2",
                    }}
                  />
                }
                label={
                  <Typography variant="body08" sx={{ color: "#595959" }}>
                    {field.name === "terms" ? (
                      <>
                        I have read and agreed to{" "}
                        <MuiLink
                          component={NextLink}
                          href="/terms-conditions"
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{
                            color: "blueSelected",
                            fontWeight: 500,
                            textDecoration: "none",
                          }}
                        >
                          terms
                        </MuiLink>{" "}
                        &{" "}
                        <MuiLink
                          component={NextLink}
                          href="/privacy-policy/"
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{
                            color: "blueSelected",
                            fontWeight: 500,
                            textDecoration: "none",
                          }}
                        >
                          privacy policy
                        </MuiLink>
                      </>
                    ) : (
                      field.label
                    )}
                  </Typography>
                }
              />

              {fieldErrors[field.name] && (
                <Box sx={{ color: "error.main", fontSize: 10 }}>
                  {fieldErrors[field.name]}
                </Box>
              )}
            </Box>
          );
        })}

        {/* reCAPTCHA widget — shown above submit button */}
        <Box
          sx={{
            gridColumn: {
              xs: "1",
              md: "1 / -1",
            },
            transform: {
              xs: "scale(0.72)",
              sm: "scale(0.9)",
              md: "scale(1)",
            },
            transformOrigin: { xs: "left", sm: "center" },
          }}
        >
          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey="6Lc-Y0QtAAAAAP5gy2i1-4Y6JLjaO7pDLewpS1CV"
            onChange={(token) => {
              setRecaptchaToken(token);
              setRecaptchaError(null);
            }}
            onExpired={() => setRecaptchaToken(null)}
          />

          {recaptchaError && (
            <Box
              sx={{
                color: "error.main",
                fontSize: 12,
                mt: 0.5,
              }}
            >
              {recaptchaError}
            </Box>
          )}
        </Box>

        {/* LSQ / server error shown above submit button */}
        {error && (
          <Alert
            severity="error"
            sx={{
              fontSize: "0.85rem",
              gridColumn: {
                xs: "1",
                md: "1 / -1",
              },
            }}
          >
            {error}
          </Alert>
        )}

        <Button
          type="submit"
          variant="contained"
          disabled={loading}
          fullWidth
          sx={{
            gridColumn: {
              xs: "1",
              md: "1 / -1",
            },
          }}
        >
          {loading ? (
            <CircularProgress size={22} sx={{ color: "white" }} />
          ) : (
            "Submit"
          )}
        </Button>
      </Box>
    </Box>
  );
}
