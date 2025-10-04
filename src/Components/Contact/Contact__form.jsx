import React from "react";

const Contact__form = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start px-4">
        {/* Contact Form Column */}
        <div className="bg-white p-8 border border-gray-300 rounded-sm">
          <h1 className="text-2xl font-bold mb-6 text-gray-800 text-center">Contact Us</h1>
          <form className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-gray-700 mb-2">Email</label>
              <input type="email" id="email" className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none" placeholder="Your email" />
            </div>
            <div>
              <label htmlFor="message" className="block text-gray-700 mb-2">Message</label>
              <textarea id="message" rows="5" className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none" placeholder="Your message"></textarea>
            </div>
            <button type="submit" className="bg-black w-full text-white px-6 py-2 rounded-full hover:bg-[#6c7ae0] transition-colors font-semibold cursor-pointer">SEND MESSAGE</button>
          </form>
        </div>
        {/* Contact Info Column */}
        <div className="bg-white rounded-sm border border-gray-300 p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Contact Information</h2>
          <p className="text-gray-600 mb-2">123 Main Street, City, Country</p>
          <p className="text-gray-600 mb-2">Phone: <a href="tel:+1234567890" className="text-blue-500 hover:underline">+1 234 567 890</a></p>
          <p className="text-gray-600 mb-2">Email: <a href="mailto:info@gozastore.com" className="text-blue-500 hover:underline">info@gozastore.com</a></p>
          <p className="text-gray-600 mt-4">Open: Mon - Fri, 9am - 6pm</p>
        </div>
      </div>
    </section>
  );
};

export default Contact__form;
