import { useState } from 'react';
import { X, Calendar, Clock, User, Phone, Mail, CreditCard, CheckCircle } from 'lucide-react';

interface BookingSystemProps {
  onClose: () => void;
}

const services = [
  { id: 'diagnosis', name: 'Diagnoza logopedyczna', duration: '60 min', price: '150 zł' },
  { id: 'therapy', name: 'Terapia logopedyczna', duration: '45 min', price: '120 zł' },
  { id: 'online', name: 'Konsultacja online', duration: '30 min', price: '100 zł' },
  { id: 'follow-up', name: 'Wizyta kontrolna', duration: '30 min', price: '80 zł' },
];

const availableDates = [
  { date: '2025-11-24', slots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'] },
  { date: '2025-11-25', slots: ['09:00', '10:00', '13:00', '14:00', '15:00'] },
  { date: '2025-11-26', slots: ['10:00', '11:00', '14:00', '15:00', '16:00', '17:00'] },
  { date: '2025-11-27', slots: ['09:00', '11:00', '13:00', '15:00', '16:00'] },
  { date: '2025-11-28', slots: ['09:00', '10:00', '11:00', '14:00'] },
];

export function BookingSystem({ onClose }: BookingSystemProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    notes: '',
    payment: false,
  });

  const selectedService = services.find(s => s.id === formData.service);
  const selectedDateSlots = availableDates.find(d => d.date === formData.date)?.slots || [];

  const handleSubmit = () => {
    setStep(4); // Success step
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('pl-PL', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-gray-800">Umów wizytę</h2>
            <div className="flex gap-2 mt-2">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-1 w-16 rounded-full ${
                    step >= s ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <div className="p-6">
          {step === 1 && (
            <div>
              <h3 className="text-gray-800 mb-6">Wybierz usługę</h3>
              <div className="space-y-4">
                {services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => {
                      setFormData({ ...formData, service: service.id });
                      setStep(2);
                    }}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all hover:border-blue-300 ${
                      formData.service === service.id
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-gray-800 mb-1">{service.name}</div>
                        <div className="text-gray-500">{service.duration}</div>
                      </div>
                      <div className="text-blue-600">{service.price}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <button
                onClick={() => setStep(1)}
                className="text-blue-600 mb-4 hover:underline"
              >
                ← Wróć do wyboru usługi
              </button>
              
              <h3 className="text-gray-800 mb-6">Wybierz termin</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-3">Data</label>
                  <div className="space-y-2">
                    {availableDates.map((dateOption) => (
                      <button
                        key={dateOption.date}
                        onClick={() => setFormData({ ...formData, date: dateOption.date, time: '' })}
                        className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                          formData.date === dateOption.date
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        {formatDate(dateOption.date)}
                      </button>
                    ))}
                  </div>
                </div>

                {formData.date && (
                  <div>
                    <label className="block text-gray-700 mb-3">Godzina</label>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedDateSlots.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setFormData({ ...formData, time: slot })}
                          className={`p-3 rounded-lg border-2 transition-all ${
                            formData.time === slot
                              ? 'border-blue-600 bg-blue-50'
                              : 'border-gray-200 hover:border-blue-300'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {formData.date && formData.time && (
                <button
                  onClick={() => setStep(3)}
                  className="mt-6 w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Dalej
                </button>
              )}
            </div>
          )}

          {step === 3 && (
            <div>
              <button
                onClick={() => setStep(2)}
                className="text-blue-600 mb-4 hover:underline"
              >
                ← Wróć do wyboru terminu
              </button>
              
              <h3 className="text-gray-800 mb-6">Twoje dane</h3>

              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <div className="text-gray-700 mb-2">Podsumowanie:</div>
                <div className="text-gray-800">{selectedService?.name}</div>
                <div className="text-gray-600">{formatDate(formData.date)} o {formData.time}</div>
                <div className="text-blue-600 mt-2">{selectedService?.price}</div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2">
                    <User className="w-4 h-4 inline mr-2" />
                    Imię i nazwisko
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Jan Kowalski"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="jan@example.com"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    <Phone className="w-4 h-4 inline mr-2" />
                    Telefon
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="+48 123 456 789"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Dodatkowe informacje (opcjonalnie)
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Dodatkowe uwagi dotyczące wizyty..."
                  />
                </div>

                <div className="border-t pt-4">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.payment}
                      onChange={(e) => setFormData({ ...formData, payment: e.target.checked })}
                      className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-gray-700">
                      <CreditCard className="w-4 h-4 inline mr-2" />
                      Chcę zapłacić online (opcjonalnie)
                    </span>
                  </label>
                  <p className="text-gray-500 ml-8 mt-1">
                    Możesz również zapłacić gotówką lub kartą na miejscu
                  </p>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                disabled={!formData.name || !formData.email || !formData.phone}
                className="mt-6 w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Potwierdź rezerwację
              </button>
            </div>
          )}

          {step === 4 && (
            <div className="py-12 text-center">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-gray-800 mb-3">Wizyta zarezerwowana!</h3>
              <p className="text-gray-600 mb-2">
                Potwierdzenie zostało wysłane na adres: <strong>{formData.email}</strong>
              </p>
              <p className="text-gray-600">
                Otrzymasz również SMS z przypomnieniem na numer: <strong>{formData.phone}</strong>
              </p>
              <div className="mt-8 p-4 bg-blue-50 rounded-lg inline-block">
                <div className="text-gray-700 mb-2">Szczegóły wizyty:</div>
                <div className="text-gray-800">{selectedService?.name}</div>
                <div className="text-gray-600">{formatDate(formData.date)} o {formData.time}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
