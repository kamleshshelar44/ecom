import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  updateQuantity,
  clearCart,
} from "../redux/slice/cartSlice";
import api from "../api/axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);

  const handleRemoveToCart = (item) => {
    dispatch(removeFromCart(item.id));
    toast.success(`${item.name} removed from cart!`);
  };

  const initialValues = { firstName: "", lastName: "", address: "" };

  const validationSchema = Yup.object({
    firstName: Yup.string().required("First name is required"),
    lastName: Yup.string().required("Last name is required"),
    address: Yup.string().required("Address is required"),
  });

  const submitOrder = async (values, { setSubmitting, resetForm }) => {
    try {
      const payload = { ...values, items, total };
      const res = await api.post("/orders", payload);

      if (res.data) {
        toast.success(res.data.message || "Order placed successfully!");
        dispatch(clearCart());
        resetForm();
        toast.success("Thank you for your order!");
      } else {
        toast.error(res.data?.message || "Failed to place order");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Network error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_300px] gap-6 p-4">
      <div>
        <h2 className="text-2xl font-bold mb-4">Cart</h2>

        {items.length === 0 && (
          <div className="py-3">
            <p className="text-gray-600 text-lg mb-4">Your cart is empty.</p>
            <Link
              to="/"
              className="inline-block bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-blue-700 hover:shadow-xl transition duration-300"
            >
              Explore Products
            </Link>
          </div>
        )}

        {items.map((item) => (
          <div key={item.id} className="flex gap-4 border-b border-gray-200 py-4">
            <img
              src={item.image}
              alt={item.name}
              className="w-24 h-20 object-cover rounded"
            />
            <div className="flex-1">
              <p className="font-semibold">{item.name}</p>
              <p className="text-gray-600">₹ {item.price.toFixed(2)}</p>
              <div className="flex items-center gap-2 mt-2">
                <span>Qty:</span>
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(e) =>
                    dispatch(
                      updateQuantity({
                        id: item.id,
                        quantity: Number(e.target.value),
                      })
                    )
                  }
                  className="w-16 border rounded px-2 py-1"
                />
                <button
                  onClick={() => handleRemoveToCart(item)}
                  className="text-red-500 hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {items.length > 0 && (
        <aside className="border border-gray-300 p-4 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold mb-4">Summary</h3>
          <div className="mb-4">
            <p className="font-medium">Total: ₹ {total.toFixed(2)}</p>
          </div>

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={submitOrder}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-3">
                <div>
                  <label className="block text-sm font-medium">First name *</label>
                  <Field
                    type="text"
                    name="firstName"
                    className="w-full border rounded px-3 py-2"
                  />
                  <ErrorMessage
                    name="firstName"
                    component="p"
                    className="text-red-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium">Last name *</label>
                  <Field
                    type="text"
                    name="lastName"
                    className="w-full border rounded px-3 py-2"
                  />
                  <ErrorMessage
                    name="lastName"
                    component="p"
                    className="text-red-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium">Address *</label>
                  <Field
                    as="textarea"
                    name="address"
                    className="w-full border rounded px-3 py-2"
                  />
                  <ErrorMessage
                    name="address"
                    component="p"
                    className="text-red-500 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
                >
                  {isSubmitting ? "Placing..." : "Place Order"}
                </button>
              </Form>
            )}
          </Formik>
        </aside>
      )}
    </div>
  );
}
