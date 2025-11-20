import { Check, Clock, Video, FileText } from 'lucide-react';

const pricingPlans = [
  {
    icon: FileText,
    name: 'Diagnoza logopedyczna',
    price: '150',
    duration: '60 minut',
    description: 'Kompleksowa ocena rozwoju mowy i komunikacji',
    features: [
      'Szczegółowy wywiad z rodzicem',
      'Badanie aparatu artykulacyjnego',
      'Ocena zaburzeń mowy i głosu',
      'Pisemna opinia logopedyczna',
      'Rekomendacje terapii',
    ],
  },
  {
    icon: Clock,
    name: 'Terapia logopedyczna',
    price: '120',
    duration: '45 minut',
    description: 'Indywidualna sesja terapeutyczna',
    features: [
      'Zajęcia dostosowane do wieku',
      'Metody zabawowe dla dzieci',
      'Ćwiczenia artykulacyjne',
      'Wsparcie rozwoju językowego',
      'Współpraca z rodzicami',
    ],
    popular: true,
  },
  {
    icon: Video,
    name: 'Konsultacja online',
    price: '100',
    duration: '30 minut',
    description: 'Wygodna konsultacja przez internet',
    features: [
      'Wideokonferencja HD',
      'Elastyczne godziny',
      'Terapia zdalna',
      'Dostęp z dowolnego miejsca',
      'Materiały do ćwiczeń w domu',
    ],
  },
  {
    icon: Check,
    name: 'Wizyta kontrolna',
    price: '80',
    duration: '30 minut',
    description: 'Ocena postępów w terapii',
    features: [
      'Przegląd postępów',
      'Modyfikacja planu terapii',
      'Wskazówki dla rodziców',
      'Krótkie ćwiczenia',
      'Planowanie dalszej terapii',
    ],
  },
];

const packages = [
  {
    name: 'Pakiet 4 terapii',
    sessions: 4,
    price: '450',
    regularPrice: '480',
    savings: '30',
  },
  {
    name: 'Pakiet 8 terapii',
    sessions: 8,
    price: '880',
    regularPrice: '960',
    savings: '80',
  },
  {
    name: 'Pakiet 12 terapii',
    sessions: 12,
    price: '1260',
    regularPrice: '1440',
    savings: '180',
  },
];

export function Pricing() {
  return (
    <section className="py-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-800 mb-4">Cennik</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Przejrzyste ceny bez ukrytych kosztów. Możliwość zakupu pakietów z rabatem.
          </p>
        </div>

        {/* Individual Services */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pricingPlans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <div
                key={index}
                className={`relative bg-white rounded-xl p-6 ${
                  plan.popular
                    ? 'border-2 border-blue-600 shadow-lg'
                    : 'border border-gray-200 shadow-sm'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm">
                      Najpopularniejsze
                    </span>
                  </div>
                )}

                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>

                <h3 className="text-gray-800 mb-2">{plan.name}</h3>
                <div className="mb-2">
                  <span className="text-blue-600">{plan.price} zł</span>
                  <span className="text-gray-500"> / {plan.duration}</span>
                </div>
                <p className="text-gray-600 mb-6">{plan.description}</p>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-600">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Package Deals */}
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 mb-16">
          <div className="text-center mb-8">
            <h3 className="text-gray-800 mb-2">Pakiety terapii z rabatem</h3>
            <p className="text-gray-600">
              Kup więcej sesji i oszczędzaj. Pakiety ważne przez 6 miesięcy.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border border-blue-200 hover:shadow-lg transition-shadow"
              >
                <h4 className="text-gray-800 mb-2">{pkg.name}</h4>
                <div className="mb-4">
                  <span className="text-blue-600">{pkg.price} zł</span>
                  <span className="text-gray-400 line-through ml-2">{pkg.regularPrice} zł</span>
                </div>
                <div className="bg-green-50 text-green-700 px-3 py-2 rounded-lg inline-block mb-4">
                  Oszczędzasz {pkg.savings} zł
                </div>
                <p className="text-gray-600">
                  {pkg.sessions} sesji terapeutycznych po 45 minut
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-blue-50 p-6 rounded-xl">
            <h4 className="text-gray-800 mb-3">Informacje o płatnościach</h4>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>Płatność gotówką lub kartą na miejscu</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>Możliwość płatności online przy rezerwacji</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>Wystawiamy faktury VAT</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>Możliwość refundacji z NFZ</span>
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl">
            <h4 className="text-gray-800 mb-3">Polityka odwoływania wizyt</h4>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>Odwołanie do 24h przed wizytą - bez opłat</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>Odwołanie później - 50% wartości wizyty</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>Niestawienie się - 100% wartości wizyty</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>Możliwość przesunięcia terminu</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 text-center bg-blue-600 text-white p-8 rounded-xl">
          <h3 className="mb-3">Bezpłatna konsultacja</h3>
          <p className="mb-6 max-w-2xl mx-auto">
            Nie jesteś pewien, jaka forma terapii będzie najlepsza? Umów się na bezpłatną 15-minutową konsultację telefoniczną.
          </p>
          <a 
            href="tel:+48516040468" 
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors"
          >
            Zadzwoń: +48 516 040 468
          </a>
        </div>
      </div>
    </section>
  );
}