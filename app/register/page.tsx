"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { API } from "@/lib/api";

const fields = [
  { name: "name", label: "Full Name", type: "text", placeholder: "Enter your name" },
  { name: "email", label: "Email Address", type: "email", placeholder: "Enter your email" },
  { name: "phone", label: "Phone Number", type: "tel", placeholder: "01xxxxxxxxx" },
  { name: "password", label: "Password", type: "password", placeholder: "Create a password" },
  { name: "rePassword", label: "Confirm Password", type: "password", placeholder: "Confirm your password" },
] as const;

const validationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .required("Name is required")
    .min(3, "Name must be at least 3 characters"),
  email: Yup.string()
    .trim()
    .required("Email is required")
    .email("Enter a valid email address"),
  phone: Yup.string()
    .required("Phone number is required")
    .matches(/^01[0125][0-9]{8}$/, "Only Egyptian phone numbers are accepted (010, 011, 012, 015)"),
  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
  rePassword: Yup.string()
    .required("Please confirm your password")
    .oneOf([Yup.ref("password")], "Passwords do not match"),
});

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const formik = useFormik({
    initialValues: { name: "", email: "", phone: "", password: "", rePassword: "" },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      setApiError("");
      const res = await fetch(`${API}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      setLoading(false);

      if (data.message === "success") {
        toast.success("Account created, please sign in");
        router.push("/login");
        return;
      }

      if (data.errors) {
        const field = data.errors.param === "password" && data.errors.msg.includes("confirmation") ? "rePassword" : data.errors.param;
        formik.setFieldError(field, data.errors.msg);
        toast.error(data.errors.msg);
      } else {
        setApiError(data.message);
        toast.error(data.message || "Something went wrong");
      }
    },
  });

  return (
    <div className="container-x py-12 max-w-xl">
      <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-center">Create Account</h1>
        <p className="text-gray-500 text-center mt-2 mb-8">Join FreshCart and start shopping fresh products</p>

        {apiError && (
          <div className="bg-red-50 text-red-600 border border-red-200 rounded-lg px-4 py-3 mb-5 text-sm">
            <i className="fa-solid fa-circle-exclamation me-2"></i>
            {apiError}
          </div>
        )}

        <form onSubmit={formik.handleSubmit} noValidate className="space-y-5">
          {fields.map((field) => {
            const hasError = formik.touched[field.name] && formik.errors[field.name];
            return (
              <div key={field.name}>
                <label htmlFor={field.name} className="block mb-1 font-medium">
                  {field.label} <span className="text-red-500">*</span>
                </label>
                <input
                  id={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  className={`input ${hasError ? "border-red-500!" : ""}`}
                  {...formik.getFieldProps(field.name)}
                />
                {hasError && (
                  <p className="text-red-500 text-sm mt-1">
                    <i className="fa-solid fa-circle-exclamation me-1"></i>
                    {formik.errors[field.name]}
                  </p>
                )}
              </div>
            );
          })}

          <button type="submit" disabled={loading} className="btn-green w-full py-3">
            {loading ? <i className="fa-solid fa-spinner fa-spin"></i> : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-gray-500 mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-green-600 font-medium hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
