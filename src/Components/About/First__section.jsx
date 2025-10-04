import React from "react";
import aboutImg from "../../assets/images/about-01.jpg";

const First__section = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center px-4">
        {/* Image Column */}
        <div className="flex justify-center">
          <img src={aboutImg} alt="About us" className="rounded-lg shadow-lg w-full max-w-md object-cover" />
        </div>
        {/* Text Column */}
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">About Our Store</h2>
          <p className="text-gray-600 mb-6">
            Welcome to Goza Store! We are passionate about delivering the best products and experiences to our customers. Our mission is to provide quality, style, and value in every purchase.
          </p>
          <button className="bg-[#6c7ae0] cursor-pointer text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors font-semibold w-fit">Learn More</button>
        </div>
      </div>
    </section>
  );
};

export default First__section;
