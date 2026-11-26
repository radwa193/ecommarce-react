"use client";

import { useState } from "react";
import { FieldInputProps } from "formik";

type Props = {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  field: FieldInputProps<string>;
  error?: string;
  touched?: boolean;
  disabled?: boolean;
  className?: string;
};

export default function FormInput({ label, name, type = "text", placeholder, field, error, touched, disabled, className = "" }: Props) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  const hasError = touched && error;

  return (
    <div>
      <label htmlFor={name} className="block mb-1 font-medium">
        {label} <span className="text-red-500">*</span>
      </label>
      <div className="relative">
        <input
          id={name}
          type={isPassword && show ? "text" : type}
          placeholder={placeholder}
          disabled={disabled}
          className={`input ${isPassword ? "pe-10" : ""} ${hasError ? "border-red-500!" : ""} ${disabled ? "bg-gray-50 text-gray-500" : ""} ${className}`}
          {...field}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
          >
            <i className={show ? "fa-regular fa-eye-slash" : "fa-regular fa-eye"}></i>
          </button>
        )}
      </div>
      {hasError && (
        <p className="text-red-500 text-sm mt-1">
          <i className="fa-solid fa-circle-exclamation me-1"></i>
          {error}
        </p>
      )}
    </div>
  );
}
