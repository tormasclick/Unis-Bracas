import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaGlobe } from 'react-icons/fa';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#368803' }}>Contact Us</h1>
          <p className="text-xl text-gray-600">Get in touch with our team for personalized service</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Information Cards */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold mb-6" style={{ color: '#368803' }}>Contact Information</h2>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#368803' }}>
                    <FaGlobe className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Website</h3>
                    <p className="text-gray-600">www.unibracas.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#25D366' }}>
                    <FaWhatsapp className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Phone (Kenya/WhatsApp)</h3>
                    <p className="text-gray-600">+254 722 936335 <span className="text-sm text-green-600">(Main)</span></p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#d6a649' }}>
                    <FaPhone className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Phone (Tanzania)</h3>
                    <p className="text-gray-600">+255 759017 435</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#368803' }}>
                    <FaPhone className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Phone (South Africa)</h3>
                    <p className="text-gray-600">+277 28855131</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#d6a649' }}>
                    <FaEnvelope className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <p className="text-gray-600">info@unisbracas.com</p>
                    <p className="text-gray-600">trade@unisbracas.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#368803' }}>
                    <FaMapMarkerAlt className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Office Location</h3>
                    <p className="text-gray-600">Mogotio 16 Road, Westlands, Nairobi, Kenya</p>
                    <p className="text-gray-600 mt-1">P.O Box 9072-00300, Nairobi, Kenya</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Form */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold mb-6" style={{ color: '#368803' }}>Send Us a Message</h2>
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <input type="text" placeholder="Your Name" className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" />
                  <input type="email" placeholder="Your Email" className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" />
                </div>
                <input type="text" placeholder="Subject" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500" />
                <textarea rows={4} placeholder="Your Message" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"></textarea>
                <button type="submit" className="w-full text-white py-3 rounded-lg font-semibold hover:shadow-lg transition" style={{ background: '#368803' }}>
                  Send Message →
                </button>
              </form>
            </div>
          </div>

          {/* Map Section */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="p-6" style={{ background: 'linear-gradient(135deg, #368803, #2a6d02)' }}>
              <h2 className="text-2xl font-bold text-white">Find Us Here</h2>
              <p className="text-green-100 mt-1">Mogotio 16 Road, Westlands, Nairobi</p>
            </div>
            <div className="h-[400px] w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.848203800652!2d36.804809!3d-1.264421!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f174d1c9c9b0d%3A0x1e0c5b5b5b5b5b5b!2sWestlands%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1699999999999!5m2!1sen!2ske"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Unis Bracas Office Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
