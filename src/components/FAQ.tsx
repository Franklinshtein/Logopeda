import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const faqs = [
  {
    category: 'Ogólne',
    questions: [
      {
        q: 'Czy potrzebuję skierowania do logopedy?',
        a: 'Nie, nie potrzebujesz skierowania. Możesz umówić się na wizytę bezpośrednio.'
      },
      {
        q: 'Jak długo trwa terapia logopedyczna?',
        a: 'Czas trwania terapii jest indywidualny i zależy od rodzaju i stopnia zaburzeń. Może trwać od kilku tygodni do kilku miesięcy. Po diagnozie przedstawię plan terapii z szacowanym czasem.'
      },
      {
        q: 'Czy terapia jest dostępna dla dorosłych?',
        a: 'Tak, pracuję zarówno z dziećmi jak i dorosłymi. Oferuję terapię afazji, dyzartrii, jąkania oraz rehabilitację głosu.'
      },
      {
        q: 'Czy mogę korzystać z refundacji NFZ?',
        a: 'Wystawiam dokumenty umożliwiające częściowy zwrot kosztów terapii z NFZ. Szczegóły dostępne podczas konsultacji.'
      },
    ]
  },
  {
    category: 'Rezerwacje i wizyty',
    questions: [
      {
        q: 'Jak umówić się na wizytę?',
        a: 'Możesz umówić się online przez system rezerwacji na stronie, telefonicznie pod numerem +48 123 456 789 lub przez email.'
      },
      {
        q: 'Czy oferujecie wizyty online?',
        a: 'Tak, prowadzę konsultacje i terapię online przez wideokonferencję. To wygodna opcja dla osób pracujących lub mieszkających daleko.'
      },
      {
        q: 'Co zrobić, jeśli muszę odwołać wizytę?',
        a: 'Proszę o kontakt minimum 24 godziny przed wizytą. Możesz odwołać lub przesunąć termin telefonicznie lub przez email.'
      },
      {
        q: 'Jak długo trwa pierwsza wizyta?',
        a: 'Pierwsza wizyta diagnostyczna trwa około 60 minut. Obejmuje wywiad, badanie i omówienie planu terapii.'
      },
    ]
  },
  {
    category: 'Terapia dzieci',
    questions: [
      {
        q: 'W jakim wieku dziecko powinno zacząć mówić?',
        a: 'Pierwsze słowa pojawiają się około 12. miesiąca życia. W wieku 2 lat dziecko powinno używać prostych zdań. Jeśli masz wątpliwości, warto skonsultować się z logopedą.'
      },
      {
        q: 'Czy rodzic może być obecny podczas terapii?',
        a: 'Tak, zwłaszcza w przypadku małych dzieci obecność rodzica jest wskazana. Rodzice otrzymują też wskazówki jak wspierać dziecko w domu.'
      },
      {
        q: 'Czy terapia logopedyczna boli?',
        a: 'Nie, terapia logopedyczna jest bezbolesna. Dla dzieci prowadzę zajęcia w formie zabawy, dzięki czemu dzieci uczestniczą w nich chętnie.'
      },
      {
        q: 'Jak często powinny odbywać się wizyty?',
        a: 'Zazwyczaj zalecam 1-2 sesje tygodniowo. Częstotliwość zależy od potrzeb dziecka i będzie ustalona po diagnozie.'
      },
    ]
  },
  {
    category: 'Płatności',
    questions: [
      {
        q: 'Jakie są formy płatności?',
        a: 'Akceptuję płatności gotówką, kartą płatniczą na miejscu oraz płatności online podczas rezerwacji.'
      },
      {
        q: 'Czy są dostępne pakiety terapii?',
        a: 'Tak, oferuję pakiety 4, 8 i 12 sesji z rabatem. Szczegóły znajdziesz w zakładce Cennik.'
      },
      {
        q: 'Czy wystawiacie faktury?',
        a: 'Tak, wystawiam faktury VAT za wszystkie usługi.'
      },
      {
        q: 'Co w przypadku niestawienia się na wizytę?',
        a: 'Niestawienie się na wizytę bez uprzedzenia skutkuje opłatą w wysokości 100% wartości wizyty. Dlatego proszę o wcześniejsze odwołanie terminu.'
      },
    ]
  },
];

export function FAQ() {
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setOpenItems(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <section className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            <HelpCircle className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-gray-800 mb-4">Często zadawane pytania</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Znajdź odpowiedzi na najczęściej zadawane pytania dotyczące terapii logopedycznej
          </p>
        </div>

        <div className="space-y-8">
          {faqs.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <h3 className="text-gray-800 mb-4">{category.category}</h3>
              <div className="space-y-3">
                {category.questions.map((faq, faqIndex) => {
                  const itemId = `${categoryIndex}-${faqIndex}`;
                  const isOpen = openItems.includes(itemId);

                  return (
                    <div
                      key={faqIndex}
                      className="bg-white rounded-xl shadow-sm overflow-hidden"
                    >
                      <button
                        onClick={() => toggleItem(itemId)}
                        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                      >
                        <span className="text-gray-800 pr-8">{faq.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-blue-600 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-4 text-gray-600">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-blue-600 text-white p-8 rounded-xl text-center">
          <h3 className="mb-3">Nie znalazłeś odpowiedzi?</h3>
          <p className="mb-6">
            Skontaktuj się ze mną, chętnie odpowiem na wszystkie pytania
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="tel:+48516040468"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Zadzwoń: +48 516 040 468
            </a>
            <a
              href="mailto:kontakt@logopeda.pl"
              className="border-2 border-white text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Napisz email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}