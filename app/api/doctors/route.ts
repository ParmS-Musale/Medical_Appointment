import { NextRequest, NextResponse } from 'next/server';

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  location: string;
  area: string;
  consultationFee: number;
  rating: number;
  patientStories: number;
  isAvailableToday: boolean;
  clinicName: string;
  additionalClinics?: number;
  image: string;
  clinicLogo?: string;
  gender: 'male' | 'female';
  experienceYears: number;
}

// Mock doctors data
const mockDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Aesthetic Heart Dermatology & Cardiology Clinic',
    specialty: 'Dermatologist',
    experience: '11 - 13 years experience',
    location: 'Jayanagar',
    area: 'JP Nagar, Bangalore',
    consultationFee: 800,
    rating: 97,
    patientStories: 159,
    isAvailableToday: true,
    clinicName: 'Aesthetic Heart Dermatology & Cardiology Clinic',
    image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    clinicLogo: 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    gender: 'female',
    experienceYears: 12
  },
  {
    id: '2',
    name: 'Dr. Sheelavathi Natraj',
    specialty: 'Dermatologist',
    experience: '21 years experience overall',
    location: 'JP Nagar,Bangalore',
    area: 'Sapphire Skin And Aesthetics Clinic + 1 more',
    consultationFee: 800,
    rating: 94,
    patientStories: 1506,
    isAvailableToday: true,
    clinicName: 'Sapphire Skin And Aesthetics Clinic',
    additionalClinics: 1,
    image: 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    gender: 'female',
    experienceYears: 21
  },
  {
    id: '3',
    name: 'Dr. Rajesh Kumar',
    specialty: 'Dermatologist',
    experience: '15 years experience overall',
    location: 'JP Nagar,Bangalore',
    area: 'Skin Care Clinic',
    consultationFee: 600,
    rating: 92,
    patientStories: 890,
    isAvailableToday: false,
    clinicName: 'Skin Care Clinic',
    image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    gender: 'male',
    experienceYears: 15
  },
  {
    id: '4',
    name: 'Dr. Priya Sharma',
    specialty: 'Pediatrician',
    experience: '8 years experience overall',
    location: 'JP Nagar,Bangalore',
    area: 'Child Care Hospital',
    consultationFee: 500,
    rating: 96,
    patientStories: 654,
    isAvailableToday: true,
    clinicName: 'Child Care Hospital',
    image: 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    gender: 'female',
    experienceYears: 8
  },
  {
    id: '5',
    name: 'Dr. Anita Reddy',
    specialty: 'Gynecologist/Obstetrician',
    experience: '18 years experience overall',
    location: 'JP Nagar,Bangalore',
    area: 'Women\'s Health Center',
    consultationFee: 700,
    rating: 95,
    patientStories: 1205,
    isAvailableToday: true,
    clinicName: 'Women\'s Health Center',
    image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    gender: 'female',
    experienceYears: 18
  }
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  
  const location = searchParams.get('location') || '';
  const specialty = searchParams.get('specialty') || '';
  const gender = searchParams.get('gender') || '';
  const experience = searchParams.get('experience') || '';
  const sortBy = searchParams.get('sortBy') || 'relevance';

  let filteredDoctors = mockDoctors;

  // Filter by specialty
  if (specialty && specialty !== 'Other') {
    filteredDoctors = filteredDoctors.filter(doctor => 
      doctor.specialty.toLowerCase().includes(specialty.toLowerCase())
    );
  }

  // Filter by gender
  if (gender && gender !== 'all') {
    filteredDoctors = filteredDoctors.filter(doctor => doctor.gender === gender);
  }

  // Filter by experience
  if (experience && experience !== 'all') {
    switch (experience) {
      case '0-5':
        filteredDoctors = filteredDoctors.filter(doctor => doctor.experienceYears <= 5);
        break;
      case '5-10':
        filteredDoctors = filteredDoctors.filter(doctor => doctor.experienceYears > 5 && doctor.experienceYears <= 10);
        break;
      case '10+':
        filteredDoctors = filteredDoctors.filter(doctor => doctor.experienceYears > 10);
        break;
    }
  }

  // Sort results
  switch (sortBy) {
    case 'rating':
      filteredDoctors.sort((a, b) => b.rating - a.rating);
      break;
    case 'experience':
      filteredDoctors.sort((a, b) => b.experienceYears - a.experienceYears);
      break;
    case 'fee':
      filteredDoctors.sort((a, b) => a.consultationFee - b.consultationFee);
      break;
    default:
      // Keep original order for relevance
      break;
  }

  return NextResponse.json({
    doctors: filteredDoctors,
    total: filteredDoctors.length,
    location,
    specialty
  });
}