"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { useCart } from "@/context/CartContext";
import Loading from "@/components/Loading";
import { API } from "@/lib/api";
import { Address } from "@/types";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, token, getCart, resetCart } = useCart();
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [payment, setPayment] = useState("cash");
  const [addresses, setAddresses] = useState<Address[]>([]);

  useEffect(() => {
    if (!token) return;
    getCart().then(() => setLoaded(true));
    fetch(`${API}/addresses`, { headers: { token } })
      .then((res) => res.json())
      .then((data) => setAddresses(data.data || []));
  }, [token, getCart]);

  const formik = useFormik({
    initialValues: { details: "", phone: "", city: "" },
    validationSchema: Yup.object({
      details: Yup.string().required("Address details are required"),
      phone: Yup.string()
        .matches(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number")
        .required("Phone is required"),
      city: Yup.string().required("City is required"),
    }),
    onSubmit: async (values) => {
      if (!cart) return;
      setLoading(true);
      const url =
        payment === "cash"
          ? `${API}/orders/${cart._id}`
          : `${API}/orders/checkout-session/${cart._id}?url=${window.location.origin}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", token },
        body: JSON.stringify({ shippingAddress: values }),
      });
      const data = await res.json();
      setLoading(false);
      if (data.status !== "success") {
        toast.error(data.message || "Something went wrong");
        return;
      }
      if (payment === "cash") {
        toast.success("Order placed successfully");
        resetCart();
        router.push("/allorders");
      } else {
        window.location.href = data.session.url;
      }
    },
  });

  function fillAddress(address: Address) {
    formik.setValues({ details: address.details, phone: address.phone, city: address.city });
  }

  if (!loaded) return <Loading />;

  if (!cart || cart.products.length === 0) {
    return (
      <div className="container-x py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
        <Link href="/products" className="btn-green">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container-x py-10">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <form onSubmit={formik.handleSubmit} className="lg:col-span-2 space-y-6">
          <div className="border border-gray-100 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">
              <i className="fa-solid fa-location-dot text-green-600 me-2"></i>Shipping Address
            </h2>

            {addresses.length > 0 && (
              <div className="mb-5">
                <p className="text-sm text-gray-500 mb-2">Use a saved address:</p>
                <div className="flex flex-wrap gap-2">
                  {addresses.map((address) => (
                    <button
                      type="button"
                      key={address._id}
                      onClick={() => fillAddress(address)}
                      className="border border-gray-200 rounded-lg px-3 py-2 text-sm hover:border-green-600 hover:text-green-600 cursor-pointer"
                    >
                      {address.name} - {address.city}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label htmlFor="city" className="block mb-1 font-medium">City</label>
                <input id="city" type="text" placeholder="Cairo" className="input" {...formik.getFieldProps("city")} />
                {formik.touched.city && formik.errors.city && (
                  <p className="text-red-500 text-sm mt-1">{formik.errors.city}</p>
                )}
              </div>
              <div>
                <label htmlFor="details" className="block mb-1 font-medium">Address Details</label>
                <textarea
                  id="details"
                  rows={3}
                  placeholder="Street, building, apartment"
                  className="input"
                  {...formik.getFieldProps("details")}
                ></textarea>
                {formik.touched.details && formik.errors.details && (
                  <p className="text-red-500 text-sm mt-1">{formik.errors.details}</p>
                )}
              </div>
              <div>
                <label htmlFor="phone" className="block mb-1 font-medium">Phone Number</label>
                <input id="phone" type="tel" placeholder="01xxxxxxxxx" className="input" {...formik.getFieldProps("phone")} />
                {formik.touched.phone && formik.errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{formik.errors.phone}</p>
                )}
              </div>
            </div>
          </div>

          <div className="border border-gray-100 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">
              <i className="fa-regular fa-credit-card text-green-600 me-2"></i>Payment Method
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className={`flex items-center gap-3 border rounded-lg p-4 cursor-pointer ${payment === "cash" ? "border-green-600 bg-green-50" : "border-gray-200"}`}>
                <input type="radio" name="payment" checked={payment === "cash"} onChange={() => setPayment("cash")} className="accent-green-600" />
                <i className="fa-solid fa-money-bill-wave text-green-600"></i>
                <div>
                  <p className="font-medium">Cash on Delivery</p>
                  <p className="text-xs text-gray-500">Pay when you receive your order</p>
                </div>
              </label>
              <label className={`flex items-center gap-3 border rounded-lg p-4 cursor-pointer ${payment === "online" ? "border-green-600 bg-green-50" : "border-gray-200"}`}>
                <input type="radio" name="payment" checked={payment === "online"} onChange={() => setPayment("online")} className="accent-green-600" />
                <i className="fa-regular fa-credit-card text-green-600"></i>
                <div>
                  <p className="font-medium">Online Payment</p>
                  <p className="text-xs text-gray-500">Pay securely with your card</p>
                </div>
              </label>
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-green w-full py-3">
            {loading ? (
              <i className="fa-solid fa-spinner fa-spin"></i>
            ) : payment === "cash" ? (
              "Place Order"
            ) : (
              "Proceed to Payment"
            )}
          </button>
        </form>

        <div className="border border-gray-100 rounded-xl p-6 h-fit">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          <div className="space-y-3 max-h-80 overflow-y-auto mb-4">
            {cart.products.map((item) => (
              <div key={item._id} className="flex gap-3 items-center">
                <div className="relative w-14 h-14 shrink-0">
                  <Image src={item.product.imageCover} alt={item.product.title} fill sizes="56px" className="object-contain" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm line-clamp-1">{item.product.title}</p>
                  <p className="text-xs text-gray-500">{item.count} x {item.price} EGP</p>
                </div>
                <p className="text-sm font-semibold">{item.count * item.price} EGP</p>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-gray-600 mb-2">
            <span>Subtotal</span>
            <span>{cart.totalCartPrice} EGP</span>
          </div>
          <div className="flex justify-between text-gray-600 mb-4">
            <span>Shipping</span>
            <span className="text-green-600">Free</span>
          </div>
          <div className="flex justify-between border-t border-gray-100 pt-4 text-lg font-bold">
            <span>Total</span>
            <span className="text-green-600">{cart.totalCartPrice} EGP</span>
          </div>
        </div>
      </div>
    </div>
  );
}
