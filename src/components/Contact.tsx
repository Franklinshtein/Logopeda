import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <section className="py-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-800 mb-4">Kontakt</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Masz pytania? Skontaktuj się ze mną dowolnym sposobem
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Info */}
          <div>
            <h3 className="text-gray-800 mb-8">Dane kontaktowe</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="text-gray-700 mb-1">Telefon</div>
                  <a href="tel:+48516040468" className="text-gray-900 hover:text-blue-600">
                    +48 516 040 468
                  </a>
                  <p className="text-gray-500 text-sm mt-1">
                    Pon-Pt: 8:00 - 18:00
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="text-gray-700 mb-1">Email</div>
                  <a href="mailto:kontakt@logopeda.pl" className="text-gray-900 hover:text-blue-600">
                    kontakt@logopeda.pl
                  </a>
                  <p className="text-gray-500 text-sm mt-1">
                    Odpowiadam w ciągu 24h
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="text-gray-700 mb-1">Adres</div>
                  <div className="text-gray-900">ul. Przykładowa 15/3</div>
                  <div className="text-gray-900">00-001 Warszawa</div>
                  <p className="text-gray-500 text-sm mt-1">
                    Przychodnia na parterze
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="text-gray-700 mb-2">Godziny przyjęć</div>
                  <div className="space-y-1 text-gray-600">
                    <div className="flex justify-between gap-8">
                      <span>Poniedziałek - Piątek:</span>
                      <span>9:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between gap-8">
                      <span>Sobota:</span>
                      <span>9:00 - 14:00</span>
                    </div>
                    <div className="flex justify-between gap-8">
                      <span>Niedziela:</span>
                      <span>Nieczynne</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-blue-50 rounded-xl">
              <h4 className="text-gray-800 mb-3">Dojazd komunikacją miejską</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Autobus: linie 105, 180, 195 - przystanek "Centralna"</li>
                <li>• Metro: linia M1 - stacja "Centrum" (5 min pieszo)</li>
                <li>• Tramwaj: linie 10, 14, 18 - przystanek "Plac Główny"</li>
              </ul>
              <p className="text-gray-600 mt-3">
                Parking dla pacjentów dostępny przed budynkiem.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-gray-800 mb-8">Wyślij wiadomość</h3>
            
            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <h4 className="text-gray-800 mb-2">Wiadomość wysłana!</h4>
                <p className="text-gray-600">
                  Dziękuję za kontakt. Odpowiem najszybciej jak to możliwe.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-700 mb-2">
                    Imię i nazwisko <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Jan Kowalski"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="jan@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">
                      Telefon <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="+48 123 456 789"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Temat <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Wybierz temat</option>
                    <option value="diagnosis">Pytanie o diagnozę</option>
                    <option value="therapy">Pytanie o terapię</option>
                    <option value="appointment">Umówienie wizyty</option>
                    <option value="price">Pytanie o cennik</option>
                    <option value="other">Inny temat</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Wiadomość <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Opisz swoją sprawę..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Wyślij wiadomość
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Map */}
        <div>
          <h3 className="text-gray-800 mb-6">Jak do nas trafić</h3>
          <div className="bg-gray-200 rounded-xl overflow-hidden h-96 flex items-center justify-center">
            <div className="text-center text-gray-600">
              <MapPin className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <p>Tutaj pojawi się mapa Google</p>
              <p className="text-sm mt-2">ul. Przykładowa 15/3, 00-001 Warszawa</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}