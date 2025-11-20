import { GraduationCap, Award, Heart, Star } from 'lucide-react';
import profileImage from 'figma:asset/5324d4ea2780744836092e428d66e8a18310c842.png';

interface AboutMeProps {
  fullPage?: boolean;
}

export function AboutMe({ fullPage = false }: AboutMeProps) {
  return (
    <section id="about-section" className={`py-20 bg-white ${fullPage ? 'min-h-screen' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-800 mb-4">O mnie</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Jestem certyfikowanym logopedą z wieloletnim doświadczeniem w pracy z dziećmi i dorosłymi
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="order-2 md:order-1">
            <h3 className="text-gray-800 mb-6">mgr Diana Veteorets</h3>
            
            <p className="text-gray-600 mb-6">
              Jestem absolwentką logopedii na Uniwersytecie Warszawskim. Od 15 lat zajmuję się 
              diagnozą i terapią zaburzeń mowy i komunikacji u dzieci oraz dorosłych.
            </p>

            <p className="text-gray-600 mb-8">
              Moją pasją jest praca z dziećmi i pomaganie im w przezwyciężaniu trudności 
              komunikacyjnych. Każdy pacjent otrzymuje indywidualnie dostosowany program terapii, 
              który uwzględnia jego potrzeby i możliwości.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <GraduationCap className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-gray-800 mb-1">Wykształcenie</h4>
                  <p className="text-gray-600">Magister logopedii, Uniwersytet Warszawski</p>
                  <p className="text-gray-600">Liczne kursy specjalistyczne i szkolenia</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Award className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-gray-800 mb-1">Certyfikaty</h4>
                  <p className="text-gray-600">Certyfikat Polskiego Towarzystwa Logopedycznego</p>
                  <p className="text-gray-600">Metoda Krakowska, Terapia Ręki, AAC</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Heart className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-gray-800 mb-1">Specjalizacje</h4>
                  <p className="text-gray-600">Zaburzenia wymowy, opóźniony rozwój mowy</p>
                  <p className="text-gray-600">Jąkanie, autyzm, niepełnosprawność intelektualna</p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
              <img
                src={profileImage}
                alt="Diana Veteorets - Logopeda"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {fullPage && (
          <div className="mt-16">
            <h3 className="text-gray-800 mb-8 text-center">Moje podejście do terapii</h3>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-blue-50 p-6 rounded-xl">
                <Star className="w-10 h-10 text-blue-600 mb-4" />
                <h4 className="text-gray-800 mb-3">Indywidualne podejście</h4>
                <p className="text-gray-600">
                  Każdy pacjent jest inny, dlatego planuję terapię dostosowaną do jego 
                  unikalnych potrzeb i możliwości.
                </p>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl">
                <Heart className="w-10 h-10 text-blue-600 mb-4" />
                <h4 className="text-gray-800 mb-3">Z sercem i zaangażowaniem</h4>
                <p className="text-gray-600">
                  Tworzę przyjazną atmosferę, w której pacjenci czują się komfortowo 
                  i chętnie uczestniczą w zajęciach.
                </p>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl">
                <Award className="w-10 h-10 text-blue-600 mb-4" />
                <h4 className="text-gray-800 mb-3">Najnowsze metody</h4>
                <p className="text-gray-600">
                  Stale podnoszę swoje kwalifikacje i stosuję najnowsze, 
                  sprawdzone naukowo metody terapii.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}