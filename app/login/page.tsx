"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email address").required("Email is required"),
      password: Yup.string().required("Password is required"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      const res = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
      });
      setLoading(false);
      if (res?.ok) {
        toast.success("Welcome back!");
        router.push("/");
        router.refresh();
      } else {
        toast.error(res?.error || "Incorrect email or password");
      }
    },
  });

  return (
    <div className="container-x py-12 grid md:grid-cols-2 gap-10 items-center">
      <div className="hidden md:block">
        <div className="relative w-full h-96 rounded-2xl overflow-hidden bg-green-50">
          <Image
            src="https://storage.googleapis.com/uxpilot-auth.appspot.com/2e5810ff3e-e750761ebcd4ae5907db.png"
            alt="FreshCart"
            fill
            sizes="50vw"
            className="object-cover"
          />
        </div>
        <h2 className="text-2xl font-bold mt-6">
          <span className="text-green-600">FreshCart</span> - Your One-Stop Shop for Fresh Products
        </h2>
        <div className="flex gap-6 mt-4 text-gray-600 text-sm">
          <span><i className="fa-solid fa-truck text-green-600 me-2"></i>Free Delivery</span>
          <span><i className="fa-solid fa-shield-halved text-green-600 me-2"></i>Secure Payment</span>
          <span><i className="fa-solid fa-headset text-green-600 me-2"></i>24/7 Support</span>
        </div>
      </div>

      <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-center">Welcome Back!</h1>
        <p className="text-gray-500 text-center mt-2 mb-8">Sign in to continue your fresh shopping experience</p>

        <form onSubmit={formik.handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block mb-1 font-medium">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              className="input"
              {...formik.getFieldProps("email")}
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.email}</p>
            )}
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label htmlFor="password" className="font-medium">Password</label>
              <Link href="/forget-password" className="text-sm text-green-600 hover:underline">
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="input pe-10"
                {...formik.getFieldProps("password")}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
              >
                <i className={showPassword ? "fa-regular fa-eye-slash" : "fa-regular fa-eye"}></i>
              </button>
            </div>
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.password}</p>
            )}
          </div>

          <button type="submit" disabled={loading} className="btn-green w-full py-3">
            {loading ? <i className="fa-solid fa-spinner fa-spin"></i> : "Sign In"}
          </button>
        </form>

        <p className="text-center text-gray-500 mt-6">
          New to FreshCart?{" "}
          <Link href="/register" className="text-green-600 font-medium hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
