const Terms = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h1 className="text-4xl font-bold mb-6" style={{ color: '#368803' }}>Terms & Conditions</h1>
          <p className="text-gray-600 mb-8">Last updated: 2024</p>
          
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-3" style={{ color: '#d6a649' }}>1. Introduction</h2>
              <p className="text-gray-700">Welcome to Unis Bracas. By accessing our website and using our services, you agree to comply with these terms and conditions.</p>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold mb-3" style={{ color: '#d6a649' }}>2. Services</h2>
              <p className="text-gray-700">Unis Bracas provides premium agricultural export and import services, connecting East African producers with global markets.</p>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold mb-3" style={{ color: '#d6a649' }}>3. Buy-Back Guarantee</h2>
              <p className="text-gray-700">We offer a unique buy-back guarantee for unsold fresh products. Terms apply based on product type and agreement.</p>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold mb-3" style={{ color: '#d6a649' }}>4. Shipping & Delivery</h2>
              <p className="text-gray-700">Delivery times vary based on product and destination. We use cold-chain logistics to ensure product freshness.</p>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold mb-3" style={{ color: '#d6a649' }}>5. Contact Us</h2>
              <p className="text-gray-700">For any questions regarding these terms, please contact us at info@unisbracas.com or call +254 722 936335.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;
