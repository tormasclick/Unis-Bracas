const Privacy = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h1 className="text-4xl font-bold mb-6" style={{ color: '#368803' }}>Privacy Policy</h1>
          <p className="text-gray-600 mb-8">Last updated: 2024</p>
          
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-3" style={{ color: '#d6a649' }}>1. Information We Collect</h2>
              <p className="text-gray-700">We collect information you provide directly to us, including name, email address, phone number, and company details when you contact us or use our services.</p>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold mb-3" style={{ color: '#d6a649' }}>2. How We Use Your Information</h2>
              <p className="text-gray-700">We use your information to respond to inquiries, process transactions, improve our services, and communicate with you about our products.</p>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold mb-3" style={{ color: '#d6a649' }}>3. Information Sharing</h2>
              <p className="text-gray-700">We do not sell or share your personal information with third parties except as necessary to provide our services or as required by law.</p>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold mb-3" style={{ color: '#d6a649' }}>4. Data Security</h2>
              <p className="text-gray-700">We implement appropriate security measures to protect your personal information from unauthorized access or disclosure.</p>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold mb-3" style={{ color: '#d6a649' }}>5. Contact Us</h2>
              <p className="text-gray-700">If you have questions about this Privacy Policy, please contact us at info@unisbracas.com or call +254 722 936335.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
