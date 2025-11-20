import { Calendar, CheckCircle, Users, Award } from 'lucide-react';
import profileImage from 'figma:asset/5324d4ea2780744836092e428d66e8a18310c842.png';

interface HeroProps {
  onBookAppointment: () => void;
}

export function Hero({ onBookAppointment }: HeroProps) {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6">
              Profesjonalna terapia logopedyczna
            </div>
            
            <h1 className="text-gray-800 mb-6">
              Pomogę Tobie i Twojemu dziecku<br />
              mówić pewnie i wyraźnie
            </h1>
            
            <p className="text-gray-600 mb-8">
              Specjalizuję się w kompleksowej diagnozie i terapii logopedycznej dla dzieci 
              i dorosłych. Z pasją pomagam przezwyciężać trudności w komunikacji.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 text-gray-700">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                <span>15 lat doświadczenia</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Users className="w-5 h-5 text-blue-600" />
                <span>Ponad 500 pacjentów</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Award className="w-5 h-5 text-blue-600" />
                <span>Certyfikowany logopeda</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={onBookAppointment}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                Umów wizytę
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById('about-section');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors"
              >
                Dowiedz się więcej
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={profileImage}
                alt="Terapia logopedyczna"
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="text-gray-900">98% zadowolenia</div>
                  <div className="text-gray-500">pacjentów</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}