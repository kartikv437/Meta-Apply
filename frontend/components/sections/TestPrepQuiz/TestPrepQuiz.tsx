"use client";

// src/components/sections/TestPrepQuiz/TestPrepQuiz.tsx

import { useState, useEffect } from "react";
import { ReactNode } from "react";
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
  Radio,
  RadioGroup,
  LinearProgress,
  Dialog,
  IconButton,
} from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import CloseIcon from "@mui/icons-material/Close";
import { useCountries } from "@/hooks/useCountries";
import { useStates } from "@/hooks/useStates";
import { useOtp } from "@/hooks/useOtp";
import {
  testPrepQuizForm,
  testPrepQuizQuestions,
  testPrepQuizMeta,
} from "@/config/forms/testprep-quiz.form";

interface FormField {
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
  options?: { label: string; value: string }[];
  fullWidth?: boolean;
  sendToLSQ?: boolean;
  label?: string;
}

type Step = "form" | "quiz" | "result";

function getLevel(percentage: number) {
  if (percentage <= 44) return { label: "Beginner", color: "#E60000" };
  if (percentage <= 74) return { label: "Intermediate", color: "#FF7D52" };
  return { label: "Advanced", color: "#4CAF50" };
}

type FieldWrapperProps = {
  name: string;
  children: ReactNode;
  error?: string;
  fullWidth?: boolean;
};

const FieldWrapper = ({ children, error, fullWidth }: FieldWrapperProps) => {
  const hasError = !!error;

  return (
    <Box
      sx={{
        position: "relative",
        pb: hasError ? "16px" : 0,
        gridColumn: fullWidth ? { xs: "1", md: "1 / -1" } : "auto",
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

export default function TestPrepQuiz() {
  const [step, setStep] = useState<Step>("form");
  const schema = testPrepQuizForm;

  // ── Intro form state — mirrors DynamicLeadForm's own state shape ────────
  const [values, setValues] = useState<Record<string, string>>({
    phoneCode: "91",
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [timer, setTimer] = useState(0);

  const selectedCountryId = values["country"]
    ? Number(values["country"])
    : null;
  const { countries, loading: countriesLoading } = useCountries();
  const { states, loading: statesLoading } = useStates(selectedCountryId);
  const isIndia = values["phoneCode"] === "91";

  const selectedCountry = countries.find((c) => c.id === selectedCountryId);
  const selectedState = states.find((s) => s.id === Number(values["state"]));

  // OTP — same hook DynamicLeadForm uses
  const {
    otp,
    setOtp,
    otpSent,
    otpVerified,
    error: otpError,
    sendOtp,
    verifyOtp,
    resetOtp,
  } = useOtp();

  // ── Quiz state ───────────────────────────────────────────────────────────
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submittingQuiz, setSubmittingQuiz] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [scoreState, setScoreState] = useState<{
    score: number;
    percentage: number;
    levelLabel: string;
  } | null>(null);

  // Auto verify OTP
    useEffect(() => {
    if (otp.length === 4 && isIndia && otpSent && !otpVerified) {
        verifyOtp(values["phone"]);
    }
    }, [otp]);

  const totalQuestions = testPrepQuizMeta.totalQuestions;
  const currentQuestion = testPrepQuizQuestions[currentIndex];
  const isLastQuestion = currentIndex === totalQuestions - 1;

  // ── Handle Change — same logic as DynamicLeadForm ───────────────────────
  const handleChange = (name: string, value: string) => {
    let newPhoneCode: string | null = null;

    setValues((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === "country") {
        updated["state"] = "";
        const country = countries.find((c) => c.id === Number(value));
        if (country) {
            updated["phoneCode"] = String(country.phone_code);
            newPhoneCode = String(country.phone_code);
        }
      }
      return updated;
    });

    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const updated = { ...prev };
      delete updated[name];
      return updated;
    });

    if (name === "country") {
        if (newPhoneCode !== null && newPhoneCode !== values["phoneCode"]) {
 resetOtp();
      setFieldErrors((prev) => {
        const updated = { ...prev };
        delete updated["phone"];
        return updated;
      });
      setError(null);
        }
     
    }

    if (name === "phone") {
      resetOtp();
    }
  };

  // ── Validation — same rules as DynamicLeadForm's validate() ─────────────
  const validate = (): Record<string, string> => {
    const errors: Record<string, string> = {};

    schema.fields.forEach((field) => {
      const value = String(values[field.name] ?? "").trim();
      const label = field.placeholder?.replace("*", "").trim() ?? field.name;

      if (field.type === "multiselect" && !values[field.name]) {
        errors[field.name] = `${label} is required`;
        return;
      }

      if (field.required && !value) {
        errors[field.name] = `${label} is required`;
        return;
      }

      if (!value) return;

      if (field.type === "email") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value))
          errors[field.name] = "Enter a valid email address";
      }

      if (field.type === "phone") {
        const digits = value.replace(/\D/g, "");

        if (values["phoneCode"] === "91") {
          if (digits.length < 10) {
            errors[field.name] = "Enter valid 10-digit mobile number";
          } else if (digits.length > 10) {
            errors[field.name] = "Mobile number cannot exceed 10 digits";
          } else if (!otpSent || !otpVerified) {
            errors[field.name] = "Please verify your mobile number first";
          }
        } else {
          if (digits.length < 7 || digits.length > 14) {
            errors[field.name] = "Enter valid phone number";
          }
        }
      }

      if (field.type === "text" && field.name === "fullName") {
        if (value.length < 2)
          errors[field.name] = "Name must be at least 2 characters";
        else if (!/^[a-zA-Z\s'-]+$/.test(value))
          errors[field.name] =
            "Name can only contain letters, spaces, hyphens and apostrophes";
      }

      if (field.type === "checkbox" && field.required && !values[field.name]) {
        errors[field.name] = "This field is required";
      }
    });

    return errors;
  };

  // ── Start Now: validate + verify OTP, then move to quiz (no LSQ call) ──
  const handleStartQuiz = () => {
    setError(null);

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    if (isIndia && (!otpSent || !otpVerified)) {
      setError("Please verify your mobile number first.");
      return;
    }

    setFieldErrors({});
    setStep("quiz");
  };

  // ── Quiz interactions ────────────────────────────────────────────────────
  const handleSelectOption = (value: string) => {
    if (showAnswer) return;
    setSelectedOption(value);
  };

  const handleViewAnswer = () => {
    if (!selectedOption) return;
    setShowAnswer(true);
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: selectedOption }));
  };

  const goToNextQuestion = () => {
    if (selectedOption) {
      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: selectedOption }));
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption("");
    setShowAnswer(false);
  };

  // ── Final submit: ONE LSQ call, same attribute-building logic as
  //    DynamicLeadForm's handleSubmit, plus quiz score/level ──────────────
  const handleSubmitQuiz = async () => {
    const finalAnswers = { ...answers };
    if (selectedOption) finalAnswers[currentQuestion.id] = selectedOption;

    let score = 0;
    testPrepQuizQuestions.forEach((q) => {
      if (finalAnswers[q.id] === q.correctAnswer) score++;
    });

    const percentage = Math.round((score / totalQuestions) * 100);
    const level = getLevel(percentage);

    setSubmittingQuiz(true);
    setSubmitError(null);

    const code = values["phoneCode"] ? `+${values["phoneCode"]}` : "+91";

    const attributes = [
      ...schema.fields
        .filter((field) => field.sendToLSQ !== false)
        .map((field) => {
          let value = values[field.name] ?? "";
          if (field.type === "country" && selectedCountry)
            value = selectedCountry.country_name;
          if (field.type === "state" && selectedState)
            value = selectedState.state_name;
          if (field.type === "phone")
            value = `${code}-${values[field.name] ?? ""}`;
          return { Attribute: field.lsKey, Value: value };
        }),

      {
        Attribute: "mx_Meta_Lead_Source_URL",
        Value: typeof window !== "undefined" ? window.location.href : "",
      },
      { Attribute: "SearchBy", Value: "Phone" },
      { Attribute: "Source", Value: "Organic Website" },

      {
        Attribute: testPrepQuizMeta.resultAttributeKey,
        Value: `${percentage}%`,
      },
      { Attribute: testPrepQuizMeta.levelAttributeKey, Value: level.label },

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
        body: JSON.stringify({ attributes }), // no recaptchaToken — route skips check when absent
      });

      const data = await res.json();

      if (!res.ok) {
        setSubmitError(data.error || "Something went wrong. Please try again.");
        setSubmittingQuiz(false);
        return;
      }

      setScoreState({ score, percentage, levelLabel: level.label });
      setStep("result");
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setSubmittingQuiz(false);
    }
  };

  // Common props generator — identical to DynamicLeadForm's getCommonProps
  const getCommonProps = (field: FormField) => {
    const id = `field-${field.name}`;

    return {
      id,
      name: field.name,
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
          height: "45px",
          display: "flex",
          alignItems: "center",
          "& fieldset": { borderColor: "#D0D0D0" },
          "&:hover fieldset": { borderColor: "gray.500" },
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
          top: "50%",
          transform: "translate(14px, -50%) scale(1)",
          "&.MuiInputLabel-shrink": {
            top: 0,
            transform: "translate(14px, -9px) scale(0.75)",
          },
        },
      },
    };
  };

  // Reusable Select Field — identical to DynamicLeadForm's renderSelect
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
              height: "45px",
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

  // ── Step 1: Intro form ───────────────────────────────────────────────────
  if (step === "form") {
    return (
      <Box
        sx={{
          boxShadow: "0 10px 32px 0 rgb(208 208 208 / 85%)",
          borderRadius: "16px",
          backgroundColor: "common.white",
          p: { xs: "2em 1.5em",sm: "2.5em 2em", md: "2.5em 2em 3em" },
          maxWidth: 634,
          mx: {xs: '12px', sm: 'auto'},
          width: {xs: 'auto', sm: '100%'}
        }}
      >
        <Typography
          variant="heading11"
          component="h5"
          sx={{ textAlign: "center", mb: 2.5 }}
        >
          {schema.submitLabel ?? "Enquire Now"}
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1.8,
          }}
        >
          {schema.fields.map((field) => {
            if (field.type === "checkbox") return null;

            // COUNTRY
            if (field.type === "country") {
              return renderSelect(
                field,
                countries.map((c) => ({ label: c.country_name, value: c.id })),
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
                      onChange={(e) =>
                        handleChange("phoneCode", e.target.value)
                      }
                      size="small"
                      disabled={otpVerified}
                      sx={{
                        width: "100px",
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "8px 0 0 8px",
                          fontSize: "12px",
                          color: "gray.800",
                          height: "45px",
                          display: "flex",
                          alignItems: "center",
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
                                height: "45px",
                                fontSize: "12px",
                                color: "gray.800",
                              },
                              "&.Mui-focused fieldset": {
                                borderColor: "gray.500",
                                borderWidth: "1.5px",
                              },
                              "& fieldset": { borderColor: "#D0D0D0" },
                              "& .MuiInputBase-input": {
                                padding: "8px",
                                textAlign: "center",
                              },
                            }}
                          />
                        ))}
                      </Box>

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
                        <Typography
                          color="error"
                          variant="body08"
                          component="p"
                        >
                          {otpError}
                        </Typography>
                      )}
                    </Box>
                  )}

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

            // MULTISELECT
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
                      top: "50%",
                      transform: "translate(14px, -50%) scale(1)",
                      "&.MuiInputLabel-shrink": {
                        top: 0,
                        transform: "translate(14px, -9px) scale(0.75)",
                      },
                      "&.Mui-focused": { color: "primary.main" },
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
                      height: "45px",
                      display: "flex",
                      alignItems: "center",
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
                        display: "flex",
                        alignItems: "center",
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
                            "&.Mui-checked": { color: "primary.main" },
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
                      height: "auto",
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
              <Box key={field.name} sx={{ position: "relative" }}>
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
                      {field.label ?? field.placeholder}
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

          {error && <Alert severity="error">{error}</Alert>}

          <Button
            size="medium"
            sx={{
              width: "max-content",
              margin: "1em auto 0",
              p: "0.9em 2.5em",
              fontSize: {xs: '14px', md: '16px'},
              borderRadius: '8px'
            }}
            variant="contained"
            onClick={handleStartQuiz}
            endIcon={<ChevronRightIcon />}
          >
            Start Now
          </Button>
        </Box>
      </Box>
    );
  }

  // ── Reset everything and go back to the intro form ─────────────────────
  const resetQuiz = () => {
    setValues({ phoneCode: "91" });
    setFieldErrors({});
    setError(null);
    setTimer(0);
    resetOtp();

    setCurrentIndex(0);
    setSelectedOption("");
    setShowAnswer(false);
    setAnswers({});
    setSubmitError(null);
    setScoreState(null);

    setStep("form");
  };

  // ── Result modal content (rendered as an overlay, quiz screen stays behind) ─
  const renderResultModal = () => {
    if (!scoreState) return null;

    const level = getLevel(scoreState.percentage);
    const circumference = 2 * Math.PI * 50;
    const offset =
      circumference - (scoreState.percentage / 100) * circumference;

    // Single GIF per level — update these paths to your actual asset locations
    const levelGif =
      level.label === "Beginner"
        ? "/test-prep/Smiley-Gif.gif"
        : level.label === "Intermediate"
          ? "/test-prep/confity.gif"
          : "/test-prep/trophy.gif";

    return (
      <Dialog
        open={step === "result"}
        onClose={resetQuiz}
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "8px",
            p: { xs: '1em', sm: "2em" },
            mx: {xs: '12px', md: 'auto'},
            maxWidth: {xs: '100%', sm: 510},
            width: "100%",
          },
        }}
      >
        <Box sx={{ position: "relative" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <Box>
              <Typography
                variant="heading11"
                component="h4"
                sx={{
                  color: "#2E318C",
                  fontWeight: 600,
                  lineHeight: "normal",
                  pb: 2,
                  fontSize: {xs: 18, sm: 20, md: 24}
                }}
              >
                Your Quiz Result
              </Typography>
            </Box>

            <IconButton onClick={resetQuiz} size="large" sx={{ p: 0 }}>
              <CloseIcon />
            </IconButton>
          </Box>

          <Box 
            sx={{
                position: 'relative',
                '&:before': {
                    content: "''",
                    position: 'absolute',
                    backgroundImage: `url(${levelGif})`,
                    height: '100%',
                    width: '100%',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    zIndex: 10
                }
            }}>  

            <Typography
              variant="body05"
              component="p"
              fontWeight={600}
              sx={{ color: "#2E318C", fontSize: {xs: 14, md: 16} }}
            >
              Hello {values["fullName"] || ""}!
            </Typography>
            <Box
              sx={{
                position: "relative",
                display: "flex",
                justifyContent: "center",
                mt: 3,
                mb: 4.5,
                height: "100%",
              }}
            >
              <svg
                width="120"
                height="120"
                style={{ position: "relative", zIndex: 1 }}
              >
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  stroke="#e6e6e6"
                  strokeWidth="15"
                  fill="none"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  stroke={level.color}
                  strokeWidth="15"
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  style={{
                    transform: "rotate(-90deg)",
                    transformOrigin: "50% 50%",
                    transition: "stroke-dashoffset 1s ease-out",
                  }}
                />
                <text
                  x="60"
                  y="65"
                  textAnchor="middle"
                  fontSize="20"
                  fontWeight="700"
                  fill={level.color}
                  fontFamily="var(--font-body)"
                >
                  {scoreState.percentage}%
                </text>
              </svg>
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 2,
              }}
            >
              {[
                { label: "You scored", value: `${scoreState.percentage}%` },
                {
                  label: "Correct Answers",
                  value: `${scoreState.score}/${totalQuestions}`,
                },
                { label: "Level", value: level.label },
              ].map((box) => (
                <Box
                  key={box.label}
                  sx={{
                    background: "#fff",
                    borderRadius: "8px",
                    boxShadow: "0 8px 20px 0 rgb(203 203 203 / 70%)",
                    p: "12px 12px 14px 12px",
                    textAlign: "center",
                  }}
                >
                  <Typography
                    variant="heading11"
                    fontWeight={700}
                    component="p"
                    sx={{
                      color: level.color,
                      pt: "6px",
                      lineHeight: {xs: 'normal', md: '32px'},
                      mb: 0.8,
                      fontSize: {xs: 16, sm: 18, md: 20, lg: 24}
                    }}
                  >
                    {box.value}
                  </Typography>
                  <Typography
                    variant="body06"
                    component='p'
                    sx={{
                      color: "#003537",
                      fontWeight: 600,
                      lineHeight: "normal !important", 
                      fontSize: {xs: 12, sm: 14}
                    }}
                  >
                    {box.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>

          {level.label === "Beginner" && (
            <Box
              sx={{
                background: "#DFFFE6",
                borderRadius: "12px",
                p: 1.5,
                m: {xs: '20px 0px 0px', md: '32px 12px 12px'},
                textAlign: "center",
                
              }}
            >
              <Typography
                variant="body05"
                component="p"
                sx={{ color: "#444444", fontSize: {xs: 14,md: 16},lineHeight: 'normal !important' }}
              >
                Don't lose hope! Our experts will contact you shortly
              </Typography>
            </Box>
          )}
        </Box>
      </Dialog>
    );
  };

  // ── Step 2: Quiz ──────────────────────────────────────────────────────────
  return (
    <Box
      sx={{
        maxWidth: 634,
        py: { xs: 4, md: 6 },
        px: 2,
        borderRadius: "16px",
        boxShadow: "0 10px 32px 0 rgb(208 208 208 / 85%)",
        p: { xs: "2em 1.2em",sm: "2.5em 2em", md: "3.5em 2em" },
        mx: {xs: '12px', sm: 'auto'},
        width: {xs: 'auto', sm: '100%'}
      }}
    >
      <LinearProgress
        variant="determinate"
        value={((currentIndex + 1) / totalQuestions) * 100}
        sx={{
          height: {xs: '14px', md: 20},
          borderRadius: "5px",
          mb: 6,
          backgroundColor: "#eeeeee70",
          "& .MuiLinearProgress-bar": {
            backgroundColor: "#7FBE7D",
            borderRadius: "5px",
          },
        }}
      />

      <Box px={{xs: 0, md: 2}}>
        <Typography
          component="h2"
          variant="heading11"
          sx={{ color: "#535353", mb: 3, fontSize: {xs: 18, md: 24}, lineHeight: 'normal !important' }}
        >
          {currentIndex + 1}. {currentQuestion.question}
        </Typography>

        <RadioGroup
          value={selectedOption}
          onChange={(e) => handleSelectOption(e.target.value)}
        >
          {currentQuestion.options.map((option) => (
            <FormControlLabel
              key={option}
              value={option}
              control={
                <Radio
                  disabled={showAnswer}
                  sx={{
                    color: "#a0a0a0",
                    p: "0",
                    "&.Mui-checked": {
                      color: "#007aff", // selected color — change to whatever you want
                    },
                    "& .MuiSvgIcon-root": {
                      fontSize: {xs: 20, md: 22},
                    },
                  }}
                />
              }
              label={option}
              sx={{
                mb: 2.5,
                ml: 0,
                "& .MuiFormControlLabel-label": {
                  fontFamily: "var(--font-body)", // change to your desired font variable/name
                  fontSize: {xs: 16, md: 20},
                  ml: "6px",
                  lineHeight: "normal",
                  color: "#707070",
                },
              }}
            />
          ))}
        </RadioGroup>

        {showAnswer && (
          <Typography
            component="p"
            variant="body05"
            sx={{
              textAlign: "center",
              mt: 2,
              fontSize: {xs: 14, md: 16},
              color:
                selectedOption === currentQuestion.correctAnswer
                  ? "#05A400"
                  : "#E60000",
            }}
          >
            {selectedOption === currentQuestion.correctAnswer ? (
              "Correct!"
            ) : (
              <>
                Incorrect!{" "}
                <span style={{ color: "#05A400" }}>
                  The correct answer is: {currentQuestion.correctAnswer}
                </span>
              </>
            )}
          </Typography>
        )}

        {submitError && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {submitError}
          </Alert>
        )}

        <Box sx={{ textAlign: "center", mt: 3 }}>
          {!showAnswer && selectedOption && (
            <Button
              variant="outlined"
              onClick={handleViewAnswer}
              sx={{
                minWidth: {xs: 130, md: 180},
                borderRadius: "8px",
                borderColor: "#FF3185",
                color: "#FF3185",
                fontWeight: 600,
                mr: {xs: 1.2, md: 2},
                height: {xs: '45px', md: '48px'},
                p: {xs: '12px 7px', md: '12px 20px'},
                fontSize: {xs: 14, md: 16},
                "&: hover": {
                  background: "none",
                  color: "#FF3185",
                },
              }}
            >
              View Answer
            </Button>
          )}

          {!isLastQuestion && (
            <Button
              variant="contained"
              disabled={!selectedOption}
              onClick={goToNextQuestion}
              endIcon={<ChevronRightIcon />}
              sx={{
                minWidth: {xs: 140, md: 180},
                borderRadius: "8px",
                background: "linear-gradient(180deg, #FF7CB1, #FF3185)",
                height: {xs: '45px', md: '48px'},
                p: {xs: '12px 7px', md: '12px 20px'},
                fontSize: {xs: 14, md: 16},
                "&.Mui-disabled": {
                  color: "#fff",
                  cursor: "not-allowed",
                  opacity: 0.7,
                  pointerEvents: "auto",
                  background: "linear-gradient(180deg, #FF7CB1, #FF3185)",
                },
              }}
            >
              Next
            </Button>
          )}

          {isLastQuestion && (
            <Button
              variant="contained"
              disabled={!selectedOption || submittingQuiz}
              onClick={handleSubmitQuiz}
              sx={{
                minWidth: {xs: 130, md: 180},
                height: {xs: '45px', md: '48px'},
                p: {xs: '12px 7px', md: '12px 20px'},
                fontSize: {xs: 14, md: 16},
                borderRadius: "8px",
                background: "linear-gradient(180deg, #FF7CB1, #FF3185)",
                "&.Mui-disabled": {
                  color: "#fff",
                  cursor: "not-allowed",
                  opacity: 0.7,
                  pointerEvents: "auto",
                  background: "linear-gradient(180deg, #FF7CB1, #FF3185)",
                },
              }}
            >
              {submittingQuiz ? (
                <CircularProgress size={20} sx={{ color: "#fff" }} />
              ) : (
                "Submit"
              )}
            </Button>
          )}
        </Box>
      </Box>

      {renderResultModal()}
    </Box>
  );
}
