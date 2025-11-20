import { Baby, Users, Mic, Video, BookOpen, Smile } from 'lucide-react';

const services = [
  {
    icon: Baby,
    title: 'Terapia dzieci',
    description: 'Kompleksowa diagnoza i terapia zaburzeń mowy u dzieci w wieku przedszkolnym i szkolnym.',
    items: ['Opóźniony rozwój mowy', 'Wady wymowy', 'Nieprawidłowa artykulacja']
  },
  {
    icon: Users,
    title: 'Terapia dorosłych',
    description: 'Pomoc dla dorosłych z różnymi zaburzeniami mowy i komunikacji.',
    items: ['Afazja', 'Dysartria', 'Terapia głosu']
  },
  {
    icon: Mic,
    title: 'Jąkanie',
    description: 'Specjalistyczna terapia jąkania u dzieci i dorosłych.',
    items: ['Płynność mowy', 'Techniki relaksacyjne', 'Praca nad oddechem']
  },
  {
    icon: BookOpen,
    title: 'Wsparcie w nauce czytania',
    description: 'Pomoc w rozwoju umiejętności językowych i przygotowaniu do nauki czytania.',
    items: ['Świadomość fonologiczna', 'Dysleksja', 'Trudności w czytaniu']
  },
  {
    icon: Video,
    title: 'Konsultacje online',
    description: 'Wygodne konsultacje i terapia przez internet z dowolnego miejsca.',
    items: ['Wideokonferencja', 'Elastyczne godziny', 'Kontakt zdalny']
  },
  {
    icon: Smile,
    title: 'Terapia autyzmu',
    description: 'Wsparcie komunikacyjne dla dzieci ze spektrum autyzmu.',
    items: ['AAC', 'Komunikacja alternatywna', 'Rozwój społeczny']
  }
];

export function Services() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-800 mb-4">Usługi logopedyczne</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Oferuję szeroki zakres usług logopedycznych dostosowanych do indywidualnych potrzeb każdego pacjenta
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-blue-600" />
                </div>
                
                <h3 className="text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                
                <ul className="space-y-2">
                  {service.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-600">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-blue-50 p-8 rounded-xl">
          <div className="text-center">
            <h3 className="text-gray-800 mb-3">Bezpłatna konsultacja</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Nie jesteś pewien, jaka terapia będzie najlepsza? Umów się na bezpłatną 15-minutową konsultację telefoniczną.
            </p>
            <a 
              href="tel:+48516040468" 
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Zadzwoń: +48 516 040 468
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}