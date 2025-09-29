const MarketplaceBanner = () => {
  return (
    <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Digital Marketplace Hub
          </h1>
          <p className="text-xl text-indigo-100 max-w-3xl mx-auto leading-relaxed">
            Discover premium digital experiences with intelligent search,
            advanced filtering, and personalized recommendations
          </p>
          <div className="mt-6 flex justify-center space-x-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
              <span className="text-white font-medium">
                ✨ Curated Collection
              </span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
              <span className="text-white font-medium">🚀 Fast Delivery</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
              <span className="text-white font-medium">💎 Premium Quality</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default MarketplaceBanner;
