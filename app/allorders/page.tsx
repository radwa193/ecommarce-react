"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useCart } from "@/context/CartContext";
import Loading from "@/components/Loading";
import { API } from "@/lib/api";
import { Order } from "@/types";

export default function AllOrdersPage() {
  const { data: session } = useSession();
  const { getCart } = useCart();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loaded, setLoaded] = useState(false);
  const userId = session?.user.id;

  useEffect(() => {
    if (!userId) return;
    getCart();
    fetch(`${API}/orders/user/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        const list: Order[] = Array.isArray(data) ? data : [];
        setOrders(list.reverse());
        setLoaded(true);
      });
  }, [userId, getCart]);

  if (!loaded) return <Loading />;

  if (orders.length === 0) {
    return (
      <div className="container-x py-20 text-center">
        <div className="w-24 h-24 mx-auto rounded-full bg-green-50 text-green-600 flex items-center justify-center text-4xl mb-6">
          <i className="fa-solid fa-box-open"></i>
        </div>
        <h1 className="text-2xl font-bold mb-2">No orders yet</h1>
        <p className="text-gray-500 mb-6">When you place an order it will show up here.</p>
        <Link href="/products" className="btn-green">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container-x py-10">
      <h1 className="text-3xl font-bold mb-6">My Orders</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order._id} className="border border-gray-100 rounded-xl overflow-hidden">
            <div className="bg-gray-50 p-4 flex flex-wrap justify-between gap-4">
              <div>
                <p className="text-sm text-gray-500">Order</p>
                <p className="font-bold">#{order.id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Date</p>
                <p className="font-medium">{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Payment</p>
                <p className="font-medium capitalize">{order.paymentMethodType}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Total</p>
                <p className="font-bold text-green-600">{order.totalOrderPrice} EGP</p>
              </div>
              <div className="flex gap-2 items-center">
                <span className={`text-xs px-3 py-1 rounded-full ${order.isPaid ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                  {order.isPaid ? "Paid" : "Not Paid"}
                </span>
                <span className={`text-xs px-3 py-1 rounded-full ${order.isDelivered ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}>
                  {order.isDelivered ? "Delivered" : "Processing"}
                </span>
              </div>
            </div>

            <div className="p-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {order.cartItems.map((item) => (
                <div key={item._id} className="flex gap-3 items-center">
                  <div className="relative w-16 h-16 shrink-0">
                    <Image src={item.product.imageCover} alt={item.product.title} fill sizes="64px" className="object-contain" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium line-clamp-1">{item.product.title}</p>
                    <p className="text-xs text-gray-500">{item.count} x {item.price} EGP</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 px-4 py-3 text-sm text-gray-500">
              <i className="fa-solid fa-location-dot text-green-600 me-2"></i>
              {order.shippingAddress?.details}, {order.shippingAddress?.city} - {order.shippingAddress?.phone}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
