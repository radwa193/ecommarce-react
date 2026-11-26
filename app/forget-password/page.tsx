"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import FormInput from "@/components/FormInput";
import { API } from "@/lib/api";

function cleanMessage(message: string) {
  return (message || "Something went wrong").replace(/\s+/g, " ").trim();
}

export default function ForgetPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [email, setEmail] = useState("");
  const [apiError, setApiError] = useState("");

  function showError(message: string) {
    const text = cleanMessage(message);
    setApiError(text);
    toast.error(text);
  }

  async function sendCode(value: string) {
    const res = await fetch(`${API}/auth/forgotPasswords`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: value }),
    });
    return res.json();
  }

  const emailForm = useFormik({
    initialValues: { email: "" },
    validationSchema: Yup.object({
      email: Yup.string().trim().required("Email is required").email("Enter a valid email address"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      setApiError("");
      const data = await sendCode(values.email.trim());
      setLoading(false);
      if (data.statusMsg === "success") {
        toast.success("Reset code sent to your email");
        setEmail(values.email.trim());
        setStep(2);
      } else {
        showError(data.message);
      }
    },
  });

  const codeForm = useFormik({
    initialValues: { resetCode: "" },
    validationSchema: Yup.object({
      resetCode: Yup.string()
        .trim()
        .required("Reset code is required")
        .matches(/^[0-9]+$/, "Reset code must contain numbers only")
        .min(4, "Reset code is too short")
        .max(6, "Reset code must be at most 6 digits"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      setApiError("");
      const res = await fetch(`${API}/auth/verifyResetCode`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resetCode: values.resetCode.trim() }),
      });
      const data = await res.json();
      setLoading(false);
      if (data.status === "Success") {
        toast.success("Code verified");
        setStep(3);
      } else {
        codeForm.setFieldError("resetCode", cleanMessage(data.message));
        showError(data.message);
      }
    },
  });

  const passwordForm = useFormik({
    initialValues: { newPassword: "", rePassword: "" },
    validationSchema: Yup.object({
      newPassword: Yup.string().required("New password is required").min(6, "Password must be at least 6 characters"),
      rePassword: Yup.string()
        .required("Please confirm your new password")
        .oneOf([Yup.ref("newPassword")], "Passwords do not match"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      setApiError("");
      const res = await fetch(`${API}/auth/resetPassword`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, newPassword: values.newPassword }),
      });
      const data = await res.json();
      setLoading(false);
      if (data.token) {
        toast.success("Password changed, please sign in");
        router.push("/login");
      } else {
        showError(data.errors?.msg || data.message);
      }
    },
  });

  async function resendCode() {
    setResending(true);
    setApiError("");
    const data = await sendCode(email);
    setResending(false);
    if (data.statusMsg === "success") {
      toast.success("A new code was sent to your email");
      codeForm.resetForm();
    } else {
      showError(data.message);
    }
  }

  function changeEmail() {
    setApiError("");
    codeForm.resetForm();
    setStep(1);
  }

  const submitButton = (text: string) => (
    <button type="submit" disabled={loading} className="btn-green w-full py-3">
      {loading ? <i className="fa-solid fa-spinner fa-spin"></i> : text}
    </button>
  );

  return (
    <div className="container-x py-12 max-w-lg">
      <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-8">
        <div className="w-16 h-16 mx-auto rounded-full bg-green-50 text-green-600 flex items-center justify-center text-2xl mb-4">
          <i className={step === 1 ? "fa-solid fa-lock" : step === 2 ? "fa-solid fa-envelope-open-text" : "fa-solid fa-key"}></i>
        </div>

        <div className="flex justify-center gap-2 mb-6">
          {[1, 2, 3].map((s) => (
            <span key={s} className={`h-2 w-12 rounded-full ${step >= s ? "bg-green-600" : "bg-gray-200"}`}></span>
          ))}
        </div>

        {apiError && (
          <div className="bg-red-50 text-red-600 border border-red-200 rounded-lg px-4 py-3 mb-5 text-sm">
            <i className="fa-solid fa-circle-exclamation me-2"></i>
            {apiError}
          </div>
        )}

        {step === 1 && (
          <form onSubmit={emailForm.handleSubmit} noValidate className="space-y-5">
            <div className="text-center">
              <h1 className="text-2xl font-bold">Forgot Password?</h1>
              <p className="text-gray-500 mt-1">Enter your email and we will send you a reset code</p>
            </div>
            <FormInput
              label="Email Address"
              name="email"
              type="email"
              placeholder="Enter your email"
              field={emailForm.getFieldProps("email")}
              error={emailForm.errors.email}
              touched={emailForm.touched.email}
            />
            {submitButton("Send Reset Code")}
          </form>
        )}

        {step === 2 && (
          <form onSubmit={codeForm.handleSubmit} noValidate className="space-y-5">
            <div className="text-center">
              <h1 className="text-2xl font-bold">Verify Code</h1>
              <p className="text-gray-500 mt-1">
                Enter the code we sent to <b className="text-gray-700">{email}</b>
              </p>
            </div>
            <FormInput
              label="Reset Code"
              name="resetCode"
              placeholder="Enter reset code"
              className="text-center tracking-widest"
              field={codeForm.getFieldProps("resetCode")}
              error={codeForm.errors.resetCode}
              touched={codeForm.touched.resetCode}
            />
            {submitButton("Verify Code")}
            <div className="flex justify-between text-sm">
              <button type="button" onClick={changeEmail} className="text-gray-500 hover:text-green-600 cursor-pointer">
                <i className="fa-solid fa-pen me-1"></i>Change email
              </button>
              <button type="button" onClick={resendCode} disabled={resending} className="text-green-600 hover:underline cursor-pointer">
                {resending ? <i className="fa-solid fa-spinner fa-spin"></i> : "Resend code"}
              </button>
            </div>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={passwordForm.handleSubmit} noValidate className="space-y-5">
            <div className="text-center">
              <h1 className="text-2xl font-bold">Reset Password</h1>
              <p className="text-gray-500 mt-1">Create a new password for {email}</p>
            </div>
            <FormInput
              label="New Password"
              name="newPassword"
              type="password"
              placeholder="Enter new password"
              field={passwordForm.getFieldProps("newPassword")}
              error={passwordForm.errors.newPassword}
              touched={passwordForm.touched.newPassword}
            />
            <FormInput
              label="Confirm New Password"
              name="rePassword"
              type="password"
              placeholder="Confirm new password"
              field={passwordForm.getFieldProps("rePassword")}
              error={passwordForm.errors.rePassword}
              touched={passwordForm.touched.rePassword}
            />
            {submitButton("Reset Password")}
          </form>
        )}

        <p className="text-center mt-6">
          <Link href="/login" className="text-green-600 hover:underline">
            <i className="fa-solid fa-arrow-left me-1"></i>Back to Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
