import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Katarzyna M.',
    role: 'Mama 5-letniego Jasia',
    rating: 5,
    text: 'Pani Anna to wspaniały logopeda! Mój syn miał problemy z wymową, ale dzięki terapii robi ogromne postępy. Każde zajęcia są ciekawe i angażujące. Bardzo polecam!',
    date: '2 miesiące temu'
  },
  {
    name: 'Paweł K.',
    role: 'Dorosły pacjent',
    rating: 5,
    text: 'Profesjonalne podejście, indywidualne dopasowanie terapii i widoczne efekty. Po wypadku miałem problemy z mową, a teraz czuję się znacznie pewniej. Dziękuję!',
    date: '4 miesiące temu'
  },
  {
    name: 'Magdalena S.',
    role: 'Mama 7-letniej Zosi',
    rating: 5,
    text: 'Córka z niecierpliwością czeka na każde zajęcia! Pani Anna potrafi znaleźć klucz do dziecka i sprawić, że nauka jest przyjemnością. Efekty przeszły nasze oczekiwania.',
    date: '3 miesiące temu'
  },
  {
    name: 'Robert T.',
    role: 'Tata 4-letniego Kuby',
    rating: 5,
    text: 'Syn miał opóźniony rozwój mowy i byliśmy bardzo zaniepokojeni. Pani Anna nie tylko pomogła synowi, ale też nam jako rodzicom. Teraz wiemy, jak wspierać go w domu.',
    date: '5 miesięcy temu'
  },
  {
    name: 'Anna W.',
    role: 'Konsultacja online',
    rating: 5,
    text: 'Świetna opcja dla osób pracujących! Konsultacje online są równie efektywne co tradycyjne wizyty. Elastyczność godzin i profesjonalizm na najwyższym poziomie.',
    date: '1 miesiąc temu'
  },
  {
    name: 'Tomasz L.',
    role: 'Tata bliźniaków',
    rating: 5,
    text: 'Pani Anna zajmuje się obydwojgiem moich synów. Każdy ma inny plan terapii dostosowany do swoich potrzeb. Widzimy ogromne postęry u obu chłopców. Serdecznie polecamy!',
    date: '6 miesięcy temu'
  }
];

export function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-800 mb-4">Opinie pacjentów</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Zobacz, co mówią o mnie rodzice i pacjenci
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-blue-50 p-6 rounded-xl relative"
            >
              <Quote className="w-10 h-10 text-blue-200 absolute top-6 right-6" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-gray-700 mb-6 relative z-10">
                "{testimonial.text}"
              </p>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-gray-800">{testimonial.name}</div>
                  <div className="text-gray-500">{testimonial.role}</div>
                </div>
                <div className="text-gray-400">{testimonial.date}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-blue-200 px-6 py-3 rounded-lg">
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            <span className="text-gray-700">
              Średnia ocena: <span className="text-gray-900">5.0/5</span> na podstawie 120+ opinii
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
