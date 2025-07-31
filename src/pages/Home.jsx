import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const formatCardNumber = (value) =>
  value
    .replace(/\D/g, "")
    .substring(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();

const Home = () => {
  const [cardName, setCardName] = useState("Jane Doe");
  const [cardNumber, setCardNumber] = useState("0000 0000 0000 0000");
  const [expDate, setExpDate] = useState({ month: "00", year: "00" });
  const [cvc, setCvc] = useState("000");

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({ mode: "onBlur" });

  const onSubmit = (data) => {
    const month = Number(data.month);
    const plainCardNumber = data.cardNumber.replace(/\s/g, "");

    if (month < 1 || month > 12) {
      setError("month", { type: "manual", message: "Invalid month" });
      return;
    }

    if (!/^\d{16}$/.test(plainCardNumber)) {
      setError("cardNumber", {
        type: "manual",
        message: "Card number must be 16 digits",
      });
      return;
    }

    navigate("/success", {
      state: {
        cardName,
        cardNumber,
        month: data.month,
        year: data.year,
        cvc,
      },
    });
  };

  return (
    <div className="flex flex-col md:flex-row w-full min-h-screen bg-white">
      {/* Card Preview Section */}
      <div className="w-full md:w-1/3 bg-[url('/assets/images/bg-main-mobile.png')] md:bg-[url('/assets/images/bg-main-desktop.png')] bg-cover bg-center relative min-h-[300px] md:min-h-screen">
        <div className="absolute inset-0 flex flex-col md:justify-center justify-start items-center gap-6 md:gap-10 px-4 py-6">
          {/* Card Front */}
          <div className="w-[290px] sm:w-[340px] h-[180px] bg-[url('/assets/images/bg-card-front.png')] bg-contain bg-no-repeat bg-center z-10 relative md:-ml-20">
            <div className="absolute top-0 left-4 sm:left-6 h-full flex flex-col justify-center p-4 text-white w-full">
              <img
                src="/assets/images/card-logo.svg"
                alt="card logo"
                className="mb-4 w-14 sm:w-20"
              />
              <p className="text-lg sm:text-xl tracking-widest mb-4 break-words">
                {cardNumber}
              </p>
              <div className="flex justify-between text-sm sm:text-base pr-2">
                <p>{cardName}</p>
                <p>
                  {expDate.month}/{expDate.year}
                </p>
              </div>
            </div>
          </div>

          {/* Card Back */}
          <div className="w-[290px] sm:w-[340px] h-[180px] bg-[url('/assets/images/bg-card-back.png')] bg-contain bg-no-repeat bg-center z-0 relative md:ml-20">
            <div className="absolute top-[3.5rem] right-[2.5rem] text-white text-sm sm:text-base">
              {cvc}
            </div>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="w-full flex items-center justify-center md:flex-1 px-6 py-10">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-6 w-full max-w-md"
        >
          {/* Cardholder Name */}
          <div className="flex flex-col gap-2">
            <label className="uppercase text-sm font-medium text-gray-700">
              Cardholder Name
            </label>
            <input
              type="text"
              placeholder="e.g. Jane Doe"
              className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
              {...register("cardName", { required: "Can't be blank" })}
              onChange={(e) => setCardName(e.target.value)}
            />
            {errors.cardName && (
              <span className="text-red-500 text-sm">
                {errors.cardName.message}
              </span>
            )}
          </div>

          {/* Card Number */}
          <div className="flex flex-col gap-2">
            <label className="uppercase text-sm font-medium text-gray-700">
              Card Number
            </label>
            <input
              type="text"
              placeholder="e.g. 1234 5678 9123 0000"
              maxLength={19}
              className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
              {...register("cardNumber", { required: "Can't be blank" })}
              onChange={(e) => {
                const formatted = formatCardNumber(e.target.value);
                setCardNumber(formatted);
                e.target.value = formatted;
              }}
            />
            {errors.cardNumber && (
              <span className="text-red-500 text-sm">
                {errors.cardNumber.message}
              </span>
            )}
          </div>

          {/* Expiration and CVC */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Expiration */}
            <div className="flex flex-col gap-2 w-full">
              <label className="uppercase text-sm font-medium text-gray-700">
                Exp. Date (MM/YY)
              </label>
              <div className="flex gap-4">
                <input
                  type="text"
                  placeholder="MM"
                  maxLength={2}
                  inputMode="numeric"
                  className="w-1/2 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                  {...register("month", { required: "Can't be blank" })}
                  onChange={(e) =>
                    setExpDate((prev) => ({ ...prev, month: e.target.value }))
                  }
                />
                <input
                  type="text"
                  placeholder="YY"
                  maxLength={2}
                  inputMode="numeric"
                  className="w-1/2 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                  {...register("year", { required: "Can't be blank" })}
                  onChange={(e) =>
                    setExpDate((prev) => ({ ...prev, year: e.target.value }))
                  }
                />
              </div>
              {(errors.month || errors.year) && (
                <span className="text-red-500 text-sm">
                  {errors.month?.message || errors.year?.message}
                </span>
              )}
            </div>

            {/* CVC */}
            <div className="flex flex-col gap-2 w-full sm:w-1/2">
              <label className="uppercase text-sm font-medium text-gray-700">
                CVC
              </label>
              <input
                type="text"
                placeholder="e.g. 123"
                maxLength={3}
                inputMode="numeric"
                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                {...register("cvc", {
                  required: "Can't be blank",
                  pattern: {
                    value: /^[0-9]{3}$/,
                    message: "Must be 3 digits",
                  },
                })}
                onChange={(e) => setCvc(e.target.value)}
              />
              {errors.cvc && (
                <span className="text-red-500 text-sm">
                  {errors.cvc.message}
                </span>
              )}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="mt-4 w-full bg-[#311c45] text-white py-3 rounded-md font-semibold shadow-md hover:bg-[#311c45]/80 transition duration-300"
          >
            Confirm
          </button>
        </form>
      </div>
    </div>
  );
};

export default Home;
