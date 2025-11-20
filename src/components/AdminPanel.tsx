import { useState } from 'react';
import { Calendar as CalendarIcon, Users, Clock, Check, X, Edit, ChevronLeft, ChevronRight } from 'lucide-react';

// Mock data
const mockAppointments = [
  { id: 1, patient: 'Jan Kowalski', service: 'Terapia logopedyczna', date: '2025-11-24', time: '09:00', status: 'confirmed', phone: '+48 123 456 789', email: 'jan@example.com', notes: 'Pierwsze spotkanie' },
  { id: 2, patient: 'Anna Nowak', service: 'Diagnoza logopedyczna', date: '2025-11-24', time: '10:00', status: 'confirmed', phone: '+48 234 567 890', email: 'anna@example.com', notes: '' },
  { id: 3, patient: 'Piotr Wiśniewski', service: 'Konsultacja online', date: '2025-11-24', time: '14:00', status: 'pending', phone: '+48 345 678 901', email: 'piotr@example.com', notes: 'Proszę o link do spotkania' },
  { id: 4, patient: 'Maria Kowalczyk', service: 'Terapia logopedyczna', date: '2025-11-25', time: '09:00', status: 'confirmed', phone: '+48 456 789 012', email: 'maria@example.com', notes: 'Kontynuacja terapii' },
  { id: 5, patient: 'Tomasz Lewandowski', service: 'Wizyta kontrolna', date: '2025-11-25', time: '13:00', status: 'confirmed', phone: '+48 567 890 123', email: 'tomasz@example.com', notes: '' },
];

const mockPatients = [
  { id: 1, name: 'Jan Kowalski', visits: 5, lastVisit: '2025-11-17', phone: '+48 123 456 789', notes: 'Problemy z wymową głosek sz, cz' },
  { id: 2, name: 'Anna Nowak', visits: 1, lastVisit: '2025-11-10', phone: '+48 234 567 890', notes: 'Opóźniony rozwój mowy' },
  { id: 3, name: 'Maria Kowalczyk', visits: 12, lastVisit: '2025-11-18', phone: '+48 456 789 012', notes: 'Jąkanie - znaczna poprawa' },
];

export function AdminPanel() {
  const [view, setView] = useState<'calendar' | 'patients'>('calendar');
  const [calendarView, setCalendarView] = useState<'day' | 'week' | 'month'>('week');
  const [selectedDate, setSelectedDate] = useState(new Date('2025-11-24'));
  const [appointments] = useState(mockAppointments);
  const [patients] = useState(mockPatients);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('pl-PL', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  const getWeekDays = (date: Date) => {
    const week = [];
    const first = date.getDate() - date.getDay() + 1;
    for (let i = 0; i < 7; i++) {
      const day = new Date(date);
      day.setDate(first + i);
      week.push(day);
    }
    return week;
  };

  const weekDays = getWeekDays(selectedDate);

  const getAppointmentsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return appointments.filter(apt => apt.date === dateStr);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-gray-800 mb-2">Panel administracyjny</h1>
          <p className="text-gray-600">Zarządzaj wizytami i pacjentami</p>
        </div>

        {/* Navigation */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setView('calendar')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-colors ${
              view === 'calendar'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            <CalendarIcon className="w-5 h-5" />
            Kalendarz wizyt
          </button>
          <button
            onClick={() => setView('patients')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-colors ${
              view === 'patients'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Users className="w-5 h-5" />
            Baza pacjentów
          </button>
        </div>

        {view === 'calendar' && (
          <>
            {/* Calendar Controls */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => {
                      const newDate = new Date(selectedDate);
                      newDate.setDate(newDate.getDate() - 7);
                      setSelectedDate(newDate);
                    }}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <h3 className="text-gray-800">{formatDate(selectedDate)}</h3>
                  <button
                    onClick={() => {
                      const newDate = new Date(selectedDate);
                      newDate.setDate(newDate.getDate() + 7);
                      setSelectedDate(newDate);
                    }}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setCalendarView('day')}
                    className={`px-4 py-2 rounded-lg ${
                      calendarView === 'day' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    Dzień
                  </button>
                  <button
                    onClick={() => setCalendarView('week')}
                    className={`px-4 py-2 rounded-lg ${
                      calendarView === 'week' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    Tydzień
                  </button>
                  <button
                    onClick={() => setCalendarView('month')}
                    className={`px-4 py-2 rounded-lg ${
                      calendarView === 'month' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    Miesiąc
                  </button>
                </div>
              </div>
            </div>

            {/* Week View */}
            {calendarView === 'week' && (
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="grid grid-cols-7 border-b">
                  {weekDays.map((day, idx) => (
                    <div
                      key={idx}
                      className={`p-4 text-center border-r last:border-r-0 ${
                        day.toDateString() === new Date().toDateString()
                          ? 'bg-blue-50'
                          : ''
                      }`}
                    >
                      <div className="text-gray-500">
                        {day.toLocaleDateString('pl-PL', { weekday: 'short' })}
                      </div>
                      <div className="text-gray-800">
                        {day.getDate()}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7">
                  {weekDays.map((day, idx) => {
                    const dayAppointments = getAppointmentsForDate(day);
                    return (
                      <div
                        key={idx}
                        className="p-2 border-r last:border-r-0 min-h-[400px]"
                      >
                        <div className="space-y-2">
                          {dayAppointments.map((apt) => (
                            <div
                              key={apt.id}
                              className={`p-2 rounded-lg text-sm ${
                                apt.status === 'confirmed'
                                  ? 'bg-green-50 border border-green-200'
                                  : 'bg-yellow-50 border border-yellow-200'
                              }`}
                            >
                              <div className="flex items-center gap-1 mb-1">
                                <Clock className="w-3 h-3" />
                                <span>{apt.time}</span>
                              </div>
                              <div className="text-gray-800">{apt.patient}</div>
                              <div className="text-gray-500 text-xs">{apt.service}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Appointments List */}
            <div className="mt-8 bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-6 border-b">
                <h3 className="text-gray-800">Nadchodzące wizyty</h3>
              </div>
              <div className="divide-y">
                {appointments.map((apt) => (
                  <div key={apt.id} className="p-6 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-gray-800">{apt.patient}</h4>
                          <span
                            className={`px-2 py-1 rounded-full text-xs ${
                              apt.status === 'confirmed'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-yellow-100 text-yellow-700'
                            }`}
                          >
                            {apt.status === 'confirmed' ? 'Potwierdzona' : 'Oczekuje'}
                          </span>
                        </div>
                        <div className="text-gray-600 mb-1">{apt.service}</div>
                        <div className="flex items-center gap-4 text-gray-500">
                          <span className="flex items-center gap-1">
                            <CalendarIcon className="w-4 h-4" />
                            {new Date(apt.date).toLocaleDateString('pl-PL')}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {apt.time}
                          </span>
                        </div>
                        {apt.notes && (
                          <div className="mt-2 text-gray-600 text-sm">
                            Uwagi: {apt.notes}
                          </div>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg" title="Edytuj">
                          <Edit className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-2 hover:bg-green-100 rounded-lg" title="Potwierdź">
                          <Check className="w-4 h-4 text-green-600" />
                        </button>
                        <button className="p-2 hover:bg-red-100 rounded-lg" title="Anuluj">
                          <X className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {view === 'patients' && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b">
              <h3 className="text-gray-800">Baza pacjentów</h3>
            </div>
            <div className="divide-y">
              {patients.map((patient) => (
                <div key={patient.id} className="p-6 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-gray-800 mb-2">{patient.name}</h4>
                      <div className="grid grid-cols-2 gap-4 text-gray-600">
                        <div>
                          <div className="text-gray-500">Liczba wizyt:</div>
                          <div>{patient.visits}</div>
                        </div>
                        <div>
                          <div className="text-gray-500">Ostatnia wizyta:</div>
                          <div>{new Date(patient.lastVisit).toLocaleDateString('pl-PL')}</div>
                        </div>
                        <div>
                          <div className="text-gray-500">Telefon:</div>
                          <div>{patient.phone}</div>
                        </div>
                      </div>
                      {patient.notes && (
                        <div className="mt-3 p-3 bg-blue-50 rounded-lg text-gray-700">
                          <div className="text-gray-500 text-sm mb-1">Notatki:</div>
                          {patient.notes}
                        </div>
                      )}
                    </div>
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <Edit className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
