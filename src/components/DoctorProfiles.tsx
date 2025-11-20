import { Star, GraduationCap, Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const doctors = [
  {
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiologist',
    experience: '15 years',
    rating: 4.9,
    reviews: 127,
    education: 'Harvard Medical School',
    image: 'professional doctor woman'
  },
  {
    name: 'Dr. Michael Chen',
    specialty: 'Neurologist',
    experience: '12 years',
    rating: 4.8,
    reviews: 98,
    education: 'Johns Hopkins University',
    image: 'professional doctor man'
  },
  {
    name: 'Dr. Emily Rodriguez',
    specialty: 'Pediatrician',
    experience: '10 years',
    rating: 5.0,
    reviews: 156,
    education: 'Stanford Medical School',
    image: 'professional female doctor'
  },
  {
    name: 'Dr. James Williams',
    specialty: 'Orthopedic Surgeon',
    experience: '18 years',
    rating: 4.9,
    reviews: 143,
    education: 'Mayo Clinic',
    image: 'male surgeon doctor'
  }
];

export function DoctorProfiles() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-800 mb-4">Meet Our Expert Doctors</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our team of highly qualified physicians are dedicated to providing exceptional care
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doctor, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="aspect-[3/4] relative bg-gray-100">
                <ImageWithFallback
                  src={`https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80`}
                  alt={doctor.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-gray-800 mb-1">{doctor.name}</h3>
                <p className="text-blue-600 mb-3">{doctor.specialty}</p>
                
                <div className="flex items-center gap-1 mb-3">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-gray-700">{doctor.rating}</span>
                  <span className="text-gray-500">({doctor.reviews} reviews)</span>
                </div>

                <div className="space-y-2 text-gray-600">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-gray-400" />
                    <span>{doctor.experience} experience</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-gray-400" />
                    <span>{doctor.education}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
