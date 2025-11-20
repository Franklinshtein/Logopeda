import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: 'home' | 'about' | 'pricing' | 'contact' | 'faq' | 'admin') => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = (page: typeof onNavigate extends (arg: infer P) => void ? P : never) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 p-2 rounded-lg">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <span>Logopeda Diana Veteorets</span>
            </div>
            <p className="text-gray-400 mb-4">
              Profesjonalna terapia logopedyczna dla dzieci i dorosłych
            </p>
            <div className="flex gap-3">
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4">Szybkie linki</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button onClick={() => scrollToTop('home')} className="hover:text-white transition-colors">
                  Strona główna
                </button>
              </li>
              <li>
                <button onClick={() => scrollToTop('about')} className="hover:text-white transition-colors">
                  O mnie
                </button>
              </li>
              <li>
                <button onClick={() => scrollToTop('pricing')} className="hover:text-white transition-colors">
                  Cennik
                </button>
              </li>
              <li>
                <button onClick={() => scrollToTop('faq')} className="hover:text-white transition-colors">
                  FAQ
                </button>
              </li>
              <li>
                <button onClick={() => scrollToTop('admin')} className="hover:text-white transition-colors">
                  Panel logopedy
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4">Usługi</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Diagnoza logopedyczna</li>
              <li>Terapia dzieci</li>
              <li>Terapia dorosłych</li>
              <li>Konsultacje online</li>
              <li>Terapia jąkania</li>
              <li>Wsparcie w nauce czytania</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4">Kontakt</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-2">
                <Phone className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <a href="tel:+48516040468" className="hover:text-white transition-colors">
                  +48 516 040 468
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <a href="mailto:kontakt@logopeda.pl" className="hover:text-white transition-colors">
                  kontakt@logopeda.pl
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>
                  ul. Przykładowa 15/3<br />
                  00-001 Warszawa
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400">
          <p>© 2025 Logopeda Diana Veteorets. Wszelkie prawa zastrzeżone.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Polityka prywatności</a>
            <a href="#" className="hover:text-white transition-colors">Regulamin</a>
          </div>
        </div>
      </div>
    </footer>
  );
}