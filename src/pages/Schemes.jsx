import Card from '../components/Card';

const Schemes = () => {
  const schemes = [
    {
      id: 1,
      title: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
      description: 'Income support of ₹6,000 per year to all landholding farmers, paid in three equal installments.',
      eligibility: 'All landholding farmers (subject to certain exclusions)',
      benefit: '₹6,000 per year',
      icon: '💰',
      color: 'bg-green-50 border-green-200',
      link: 'https://pmkisan.gov.in/',
    },
    {
      id: 2,
      title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
      description: 'Crop insurance scheme providing financial support to farmers in case of crop failure due to natural calamities.',
      eligibility: 'All farmers growing notified crops',
      benefit: 'Insurance coverage for crop loss',
      icon: '🛡️',
      color: 'bg-blue-50 border-blue-200',
      link: 'https://pmfby.gov.in/',
    },
    {
      id: 3,
      title: 'Kisan Credit Card (KCC)',
      description: 'Provides adequate and timely credit support to farmers for their cultivation and other needs.',
      eligibility: 'All farmers including tenant farmers',
      benefit: 'Credit up to ₹3 lakhs at 7% interest',
      icon: '💳',
      color: 'bg-yellow-50 border-yellow-200',
      link: 'https://www.india.gov.in/spotlight/kisan-credit-card-kcc',
    },
    {
      id: 4,
      title: 'Soil Health Card Scheme',
      description: 'Promotes soil test-based nutrient management for improving soil health and its fertility.',
      eligibility: 'All farmers across the country',
      benefit: 'Free soil testing and recommendations',
      icon: '🌱',
      color: 'bg-purple-50 border-purple-200',
      link: 'https://soilhealth.dac.gov.in/',
    },
    {
      id: 5,
      title: 'PM Kusum (Solar Agriculture Scheme)',
      description: 'Provides solar pumps and grid-connected solar power plants for farmers.',
      eligibility: 'Individual farmers, farmer groups, cooperatives',
      benefit: 'Subsidy on solar pumps and panels',
      icon: '☀️',
      color: 'bg-orange-50 border-orange-200',
      link: 'https://mnre.gov.in/solar/schemes/',
    },
    {
      id: 6,
      title: 'National Agriculture Market (e-NAM)',
      description: 'Online trading platform for agricultural commodities across India.',
      eligibility: 'All farmers and traders',
      benefit: 'Better price discovery and transparency',
      icon: '🏪',
      color: 'bg-pink-50 border-pink-200',
      link: 'https://www.enam.gov.in/',
    },
    {
      id: 7,
      title: 'Pradhan Mantri Krishi Sinchayee Yojana (PMKSY)',
      description: 'Aims to expand cultivated area with assured irrigation and improve water use efficiency.',
      eligibility: 'All categories of farmers',
      benefit: 'Subsidy on irrigation equipment',
      icon: '💧',
      color: 'bg-cyan-50 border-cyan-200',
      link: 'https://pmksy.gov.in/',
    },
    {
      id: 8,
      title: 'Paramparagat Krishi Vikas Yojana (PKVY)',
      description: 'Promotes organic farming and provides financial assistance for certification.',
      eligibility: 'Farmers practicing organic farming',
      benefit: '₹50,000 per hectare over 3 years',
      icon: '🌿',
      color: 'bg-emerald-50 border-emerald-200',
      link: 'https://pgsindia-ncof.gov.in/',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Government Schemes 📋
          </h1>
          <p className="text-gray-600">
            Explore various government schemes and benefits available for farmers
          </p>
        </div>

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h2 className="text-2xl font-bold mb-2">Need Help with Application?</h2>
              <p className="text-primary-100">
                Our support team is here to assist you with scheme applications and queries
              </p>
            </div>
            <button className="bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors">
              Contact Support
            </button>
          </div>
        </div>

        {/* Schemes Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {schemes.map((scheme) => (
            <Card key={scheme.id} hover={false} className={`border-2 ${scheme.color}`}>
              <div className="flex items-start space-x-4">
                <div className="text-5xl flex-shrink-0">{scheme.icon}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{scheme.title}</h3>
                  <p className="text-gray-700 mb-4 leading-relaxed">{scheme.description}</p>
                  
                  <div className="space-y-3 mb-4">
                    <div className="bg-white rounded-lg p-3">
                      <p className="text-sm text-gray-600 mb-1">
                        <span className="font-semibold text-gray-900">Eligibility:</span>
                      </p>
                      <p className="text-sm text-gray-800">{scheme.eligibility}</p>
                    </div>
                    
                    <div className="bg-white rounded-lg p-3">
                      <p className="text-sm text-gray-600 mb-1">
                        <span className="font-semibold text-gray-900">Benefit:</span>
                      </p>
                      <p className="text-sm text-primary-700 font-semibold">{scheme.benefit}</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <button className="flex-1 bg-primary-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-700 transition-colors text-sm">
                      Apply Now
                    </button>
                    <a
                      href={scheme.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center border-2 border-primary-600 text-primary-600 px-4 py-2 rounded-lg font-medium hover:bg-primary-50 transition-colors text-sm"
                    >
                      Learn More
                    </a>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Help Section */}
        <div className="mt-8 bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">How to Apply?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 text-2xl">
                1️⃣
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Check Eligibility</h3>
              <p className="text-sm text-gray-600">
                Review the eligibility criteria for each scheme
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 text-2xl">
                2️⃣
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Prepare Documents</h3>
              <p className="text-sm text-gray-600">
                Gather required documents (Aadhaar, land records, bank details)
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 text-2xl">
                3️⃣
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Submit Application</h3>
              <p className="text-sm text-gray-600">
                Apply online or visit nearest agriculture office
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Schemes;
