import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Success = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state;

  if (!data) {
    navigate("/");
    return null;
  }

  return (
    <div className="flex flex-col md:flex-row w-full min-h-screen">
      {/* Card Visual */}
      <div className="w-full md:w-1/3 bg-[url('/assets/images/bg-main-mobile.png')] md:bg-[url('/assets/images/bg-main-desktop.png')] bg-cover bg-center relative min-h-[240px] md:min-h-screen">
        <div className="absolute inset-0 flex flex-col md:justify-center justify-start items-center gap-6 md:gap-8 px-4 py-6 md:px-0">
          {/* Card Front */}
          <div className="w-[290px] sm:w-[340px] h-[180px] bg-[url('/assets/images/bg-card-front.png')] bg-contain bg-no-repeat bg-center z-10 relative md:-ml-20">
            <div className="absolute top-0 left-4 sm:left-6 h-full flex flex-col justify-center p-4 text-white w-full">
              <img
                src="/assets/images/card-logo.svg"
                alt="card logo"
                className="mb-4 w-14 sm:w-20"
              />
              <p className="text-lg sm:text-xl tracking-widest mb-4 break-words">
                {data.cardNumber}
              </p>
              <div className="flex justify-between text-sm sm:text-base pr-2">
                <p>{data.cardName}</p>
                <p>
                  {data.month}/{data.year}
                </p>
              </div>
            </div>
          </div>

          {/* Card Back */}
          <div className="w-[290px] sm:w-[340px] h-[180px] bg-[url('/assets/images/bg-card-back.png')] bg-contain bg-no-repeat bg-center z-0 relative md:ml-20">
            <div className="absolute top-[3.5rem] right-[2.5rem] text-white text-sm sm:text-base">
              {data.cvc}
            </div>
          </div>
        </div>
      </div>

      {/* Form Area */}
      <div className="w-full flex items-center justify-center md:flex-1 bg-white px-6 py-12">
        <div className="flex flex-col items-center justify-center text-center w-full max-w-md">
          <div className="mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="#6c21a8"
              className="w-16 h-16"
            >
              <path
                fillRule="evenodd"
                d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-4 uppercase">
            Thank You!
          </h1>
          <p className="text-gray-600 mb-8 text-sm sm:text-base">
            We've added your card details
          </p>
          <Link
            to="/"
            className="bg-[#311c45] text-white px-6 py-3 rounded-md hover:bg-[#311c45]/80 transition w-full"
          >
            Continue
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Success;
