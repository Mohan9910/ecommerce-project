
import React, { useContext, useState } from "react";
import Title from "../component/Title";
import CartTotal from "../component/CartTotal";
import { assets } from "../assets/assets";
import { ShopContext } from "../context/ShopContext";

const Placeorder = () => {
  const [method, setMethod] = useState("Cod");
  const { navigate, currency, delivery_fee, getCartAmount } = useContext(ShopContext); // Accessing ShopContext

  const [userData, setUserData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    phone: "",
  });

  // Calculate the total amount for Razorpay dynamically
  const totalAmount = getCartAmount() === 0 ? 0 : getCartAmount() + delivery_fee;
  const totalAmountInPaisa = totalAmount * 100;  // Convert to paisa as Razorpay expects in paisa

  const postUserData = (event) => {
    const { name, value } = event.target;
    setUserData({ ...userData, [name]: value });
  };

  const submitData = async (event) => {
    event.preventDefault();
    const { firstName, lastName, email, city, state, zip, country, phone } = userData;

    // Validation to ensure all fields are filled
    if (!firstName || !lastName || !email || !city || !state || !zip || !country || !phone) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      // Submit user data to Firebase
      const res = await fetch(
        'https://react-project-a07dc-default-rtdb.firebaseio.com/UserDataRecord.json',
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            firstName,
            lastName,
            email,
            city,
            state,
            zip,
            country,
            phone,
          }),
        }
      );

      if (res.ok) {
        alert("Data successfully submitted!");
      } else {
        throw new Error("Failed to submit data");
      }

      // If Razorpay is selected, open payment UI with dynamic amount
      if (method === "razorpay") {
        openRazorpay(totalAmountInPaisa);  // Pass the total amount here in paisa
      }
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  const openRazorpay = (totalAmountInPaisa) => {
    const options = {
      key: "rzp_test_lQ0iNCGCnEu0x3", // Replace with your Razorpay Key
      amount: totalAmountInPaisa, // Total amount in paisa (INR)
      currency: "INR",
      name: "FROVER",
      description: "Order Payment",
      image: "https://example.com/your_logo.png", // Optional
      handler: function (response) {
        // Handle Razorpay payment response
        alert("Payment Successful! Payment ID: " + response.razorpay_payment_id);
        // You can also save this payment info to Firebase if needed
      },
      prefill: {
        name: userData.firstName + " " + userData.lastName,
        email: userData.email,
        contact: userData.phone,
      },
      theme: {
        color: "#F37254", // Customize Razorpay button color
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  return (
    <div className="flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h[80vh] border-t">
      {/* Left-side: User Form */}
      <form method="POST">
        <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
          <div className="text-xl sm:text-2xl my-3">
            <Title text1={"DELIVERY"} text2={"INFORMATION"} />
          </div>
          <div className="flex gap-3">
            <input
              className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
              type="text"
              name="firstName"
              placeholder="First Name"
              value={userData.firstName}
              onChange={postUserData}
            />
            <input
              className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={userData.lastName}
              onChange={postUserData}
            />
          </div>
          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text"
            name="email"
            placeholder="Email Address"
            value={userData.email}
            onChange={postUserData}
          />
          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text"
            name="street"
            placeholder="Street"
            value={userData.street}
            onChange={postUserData}
          />
          <div className="flex gap-3">
            <input
              className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
              type="text"
              name="city"
              placeholder="City"
              value={userData.city}
              onChange={postUserData}
            />
            <input
              className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
              type="text"
              name="state"
              placeholder="State"
              value={userData.state}
              onChange={postUserData}
            />
          </div>
          <div className="flex gap-3">
            <input
              className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
              type="text"
              name="zip"
              placeholder="Zip Code"
              value={userData.zip}
              onChange={postUserData}
            />
            <input
              className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
              type="text"
              name="country"
              placeholder="Country"
              value={userData.country}
              onChange={postUserData}
            />
          </div>
          <input
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="number"
            name="phone"
            placeholder="Phone Number"
            value={userData.phone}
            onChange={postUserData}
          />
        </div>
      </form>

      {/* Right-side: Cart Total and Payment Method */}
      <div className="mt-8">
        <div className="mt-8 min-w-80">
          <CartTotal />
        </div>
        <div className="mt-12">
          <Title text1={"PAYMENT"} text2={"METHOD"} />
          {/* Payment Method Selection */}
          <div className="flex gap-3 flex-col lg:flex-row">
            <div
              onClick={() => setMethod("stripe")}
              className="flex items-center gap-3 border py-2 px-2 cursor-pointer"
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${
                  method === "stripe" ? "bg-green-400" : ""
                }`}
              ></p>
              <img className="h-5 mx-4" src={assets.stripe_logo} alt="" />
            </div>
            <div
              onClick={() => setMethod("razorpay")}
              className="flex items-center gap-3 border py-2 px-2 cursor-pointer"
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${
                  method === "razorpay" ? "bg-green-400" : ""
                }`}
              ></p>
              <img className="h-5 mx-4" src={assets.razorpay_logo} alt="" />
            </div>
            <div
              onClick={() => setMethod("Cod")}
              className="flex items-center gap-3 border py-2 px-2 cursor-pointer"
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${
                  method === "Cod" ? "bg-green-400" : ""
                }`}
              ></p>
              <p className="text-xs">Cash On Delivery</p>
            </div>
          </div>
          <button
            onClick={submitData}
            className="bg-black w-full text-white py-2 mt-8"
          >
            PLACE ORDER
          </button>
        </div>
      </div>
    </div>
  );
};

export default Placeorder;
