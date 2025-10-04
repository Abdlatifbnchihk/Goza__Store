import { FaShippingFast, FaHeadset, FaLock, FaUndo } from "react-icons/fa";

const features = [
  {
    icon: <FaShippingFast className="text-4xl text-blue-500 mb-2" />,
    title: "Free Shipping",
    desc: "Enjoy free shipping on all orders over $50."
  },
  {
    icon: <FaHeadset className="text-4xl text-green-500 mb-2" />,
    title: "24/7 Support",
    desc: "Our support team is available anytime you need help."
  },
  {
    icon: <FaLock className="text-4xl text-yellow-500 mb-2" />,
    title: "Secure Payment",
    desc: "Your transactions are protected with top-grade security."
  },
  {
    icon: <FaUndo className="text-4xl text-red-500 mb-2" />,
    title: "Easy Returns",
    desc: "Hassle-free returns within 30 days of purchase."
  }
];

const Feature_Content = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Why Shop With Us?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300"
            >
              {feature.icon}
              <h3 className="text-xl font-semibold mb-2 text-gray-700 text-center">{feature.title}</h3>
              <p className="text-gray-500 text-center">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Feature_Content;
