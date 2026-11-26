"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import FormInput from "@/components/FormInput";
import { API } from "@/lib/api";
import { Address } from "@/types";

const tabs = [
  { key: "info", label: "Profile Info", icon: "fa-regular fa-user" },
  { key: "password", label: "Change Password", icon: "fa-solid fa-lock" },
  { key: "addresses", label: "My Addresses", icon: "fa-solid fa-location-dot" },
];

const phoneRule = Yup.string()
  .matches(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number")
  .required("Phone is required");

export default function ProfilePage() {
  const { data: session, update } = useSession();
  const token = session?.token || "";
  const [tab, setTab] = useState("info");
  const [loading, setLoading] = useState(false);
  const [addresses, setAddresses] = useState<Address[]>([]);

  useEffect(() => {
    if (!token) return;
    fetch(`${API}/addresses`, { headers: { token } })
      .then((res) => res.json())
      .then((data) => setAddresses(data.data || []));
  }, [token]);

  const infoForm = useFormik({
    initialValues: { name: session?.user.name || "", email: session?.user.email || "", phone: "" },
    enableReinitialize: true,
    validationSchema: Yup.object({
      name: Yup.string().min(3, "Name must be at least 3 characters").required("Name is required"),
      email: Yup.string().email("Invalid email address").required("Email is required"),
      phone: phoneRule,
    }),
    onSubmit: async (values) => {
      setLoading(true);
      const res = await fetch(`${API}/users/updateMe/`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", token },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      setLoading(false);
      if (data.message === "success") {
        await update({ name: data.user.name, email: data.user.email });
        toast.success("Profile updated");
      } else {
        toast.error(data.errors?.msg || data.message || "Something went wrong");
      }
    },
  });

  const passwordForm = useFormik({
    initialValues: { currentPassword: "", password: "", rePassword: "" },
    validationSchema: Yup.object({
      currentPassword: Yup.string().required("Current password is required"),
      password: Yup.string()
        .required("New password is required")
        .min(6, "Password must be at least 6 characters")
        .notOneOf([Yup.ref("currentPassword")], "New password must be different from the current password"),
      rePassword: Yup.string()
        .required("Please confirm your new password")
        .oneOf([Yup.ref("password")], "Passwords do not match"),
    }),
    onSubmit: async (values, { resetForm, setFieldError }) => {
      setLoading(true);
      const res = await fetch(`${API}/users/changeMyPassword`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", token },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      setLoading(false);
      if (data.message === "success") {
        await update({ token: data.token });
        resetForm();
        toast.success("Password changed successfully");
      } else if (data.errors) {
        const msg: string = data.errors.msg;
        const field = msg.toLowerCase().includes("confirmation") ? "rePassword" : data.errors.param;
        setFieldError(field, msg);
        toast.error(msg);
      } else {
        toast.error(data.message || "Something went wrong");
      }
    },
  });

  const addressForm = useFormik({
    initialValues: { name: "", details: "", phone: "", city: "" },
    validationSchema: Yup.object({
      name: Yup.string().required("Address name is required"),
      details: Yup.string().required("Details are required"),
      phone: phoneRule,
      city: Yup.string().required("City is required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      setLoading(true);
      const res = await fetch(`${API}/addresses`, {
        method: "POST",
        headers: { "Content-Type": "application/json", token },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      setLoading(false);
      if (data.status === "success") {
        setAddresses(data.data);
        resetForm();
        toast.success("Address added");
      } else {
        toast.error(data.message || "Something went wrong");
      }
    },
  });

  async function deleteAddress(id: string) {
    const res = await fetch(`${API}/addresses/${id}`, {
      method: "DELETE",
      headers: { token },
    });
    const data = await res.json();
    if (data.status === "success") {
      setAddresses(data.data);
      toast.success("Address removed");
    }
  }

  function errorText(form: { touched: Record<string, unknown>; errors: Record<string, unknown> }, name: string) {
    if (form.touched[name] && form.errors[name]) {
      return <p className="text-red-500 text-sm mt-1">{String(form.errors[name])}</p>;
    }
    return null;
  }

  const submitButton = (text: string) => (
    <button type="submit" disabled={loading} className="btn-green">
      {loading ? <i className="fa-solid fa-spinner fa-spin"></i> : text}
    </button>
  );

  return (
    <div className="container-x py-10">
      <div className="flex items-center gap-4 bg-green-50 rounded-2xl p-6 mb-8">
        <div className="w-16 h-16 rounded-full bg-green-600 text-white flex items-center justify-center text-2xl font-bold uppercase">
          {session?.user.name?.charAt(0)}
        </div>
        <div>
          <h1 className="text-2xl font-bold">{session?.user.name}</h1>
          <p className="text-gray-500">{session?.user.email}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-8">
        <aside className="border border-gray-100 rounded-xl p-3 h-fit">
          {tabs.map((item) => (
            <button
              key={item.key}
              onClick={() => setTab(item.key)}
              className={`w-full text-left px-4 py-3 rounded-lg cursor-pointer ${
                tab === item.key ? "bg-green-600 text-white" : "hover:bg-green-50"
              }`}
            >
              <i className={`${item.icon} me-2`}></i>
              {item.label}
            </button>
          ))}
        </aside>

        <div className="md:col-span-3 border border-gray-100 rounded-xl p-6">
          {tab === "info" && (
            <form onSubmit={infoForm.handleSubmit} className="space-y-4 max-w-lg">
              <h2 className="text-xl font-bold mb-2">Profile Info</h2>
              <div>
                <label className="block mb-1 font-medium">Name</label>
                <input type="text" className="input" {...infoForm.getFieldProps("name")} />
                {errorText(infoForm, "name")}
              </div>
              <div>
                <label className="block mb-1 font-medium">Email</label>
                <input type="email" className="input" {...infoForm.getFieldProps("email")} />
                {errorText(infoForm, "email")}
              </div>
              <div>
                <label className="block mb-1 font-medium">Phone</label>
                <input type="tel" placeholder="01xxxxxxxxx" className="input" {...infoForm.getFieldProps("phone")} />
                {errorText(infoForm, "phone")}
              </div>
              {submitButton("Save Changes")}
            </form>
          )}

          {tab === "password" && (
            <form onSubmit={passwordForm.handleSubmit} noValidate className="space-y-4 max-w-lg">
              <h2 className="text-xl font-bold mb-2">Change Password</h2>
              <FormInput
                label="Current Password"
                name="currentPassword"
                type="password"
                placeholder="Enter your current password"
                field={passwordForm.getFieldProps("currentPassword")}
                error={passwordForm.errors.currentPassword}
                touched={passwordForm.touched.currentPassword}
              />
              <FormInput
                label="New Password"
                name="password"
                type="password"
                placeholder="Enter a new password"
                field={passwordForm.getFieldProps("password")}
                error={passwordForm.errors.password}
                touched={passwordForm.touched.password}
              />
              <FormInput
                label="Confirm New Password"
                name="rePassword"
                type="password"
                placeholder="Confirm your new password"
                field={passwordForm.getFieldProps("rePassword")}
                error={passwordForm.errors.rePassword}
                touched={passwordForm.touched.rePassword}
              />
              {submitButton("Change Password")}
            </form>
          )}

          {tab === "addresses" && (
            <div>
              <h2 className="text-xl font-bold mb-4">My Addresses</h2>
              {addresses.length === 0 ? (
                <p className="text-gray-500 mb-6">You have no saved addresses</p>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  {addresses.map((address) => (
                    <div key={address._id} className="border border-gray-100 rounded-lg p-4 relative">
                      <button
                        onClick={() => deleteAddress(address._id)}
                        className="absolute top-3 right-3 text-red-500 hover:text-red-700 cursor-pointer"
                      >
                        <i className="fa-regular fa-trash-can"></i>
                      </button>
                      <h3 className="font-semibold">
                        <i className="fa-solid fa-location-dot text-green-600 me-2"></i>
                        {address.name}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">{address.details}</p>
                      <p className="text-sm text-gray-600">{address.city}</p>
                      <p className="text-sm text-gray-600">{address.phone}</p>
                    </div>
                  ))}
                </div>
              )}

              <form onSubmit={addressForm.handleSubmit} className="space-y-4 max-w-lg">
                <h3 className="font-bold">Add New Address</h3>
                <div>
                  <input type="text" placeholder="Address name (Home, Work...)" className="input" {...addressForm.getFieldProps("name")} />
                  {errorText(addressForm, "name")}
                </div>
                <div>
                  <input type="text" placeholder="City" className="input" {...addressForm.getFieldProps("city")} />
                  {errorText(addressForm, "city")}
                </div>
                <div>
                  <input type="text" placeholder="Details" className="input" {...addressForm.getFieldProps("details")} />
                  {errorText(addressForm, "details")}
                </div>
                <div>
                  <input type="tel" placeholder="Phone" className="input" {...addressForm.getFieldProps("phone")} />
                  {errorText(addressForm, "phone")}
                </div>
                {submitButton("Add Address")}
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
