import React from "react";
import aboutImg2 from "../../assets/images/about-02.jpg";

const Second__section = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center px-4">
        {/* Text Column (left) */}
        <div className="flex flex-col justify-center order-2 md:order-1">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Our Commitment</h2>
          <p className="text-gray-600 mb-6">
            We are dedicated to providing exceptional service and quality products. Our team works tirelessly to ensure your satisfaction and a seamless shopping experience.
          </p>
          <button className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors font-semibold w-fit">Contact Us</button>
        </div>
        {/* Image Column (right) */}
        <div className="flex justify-center order-1 md:order-2">
          <img src={aboutImg2} alt="Our Commitment" className="rounded-lg shadow-lg w-full max-w-md object-cover" />
        </div>
      </div>
    </section>
  );
};

export default Second__section;
