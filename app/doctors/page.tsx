'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, MapPin, Star, CheckCircle, Clock, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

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
}

export default function DoctorsPage() {
  const searchParams = useSearchParams();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState(searchParams.get('location') || 'Jp Nagar');
  const [specialty, setSpecialty] = useState(searchParams.get('specialty') || 'Dermatologist');
  const [filters, setFilters] = useState({
    gender: '',
    experience: '',
    sortBy: 'relevance'
  });

  useEffect(() => {
    fetchDoctors();
  }, [location, specialty, filters]);

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        location,
        specialty,
        ...filters
      });

      const response = await fetch(`/api/doctors?${queryParams}`);
      const data = await response.json();
      setDoctors(data.doctors || []);
    } catch (error) {
      console.error('Failed to fetch doctors:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    fetchDoctors();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center">Loading doctors...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <div className="text-2xl font-bold text-blue-600">practo</div>
              <nav className="hidden md:flex space-x-8">
                <a href="/" className="text-blue-600 border-b-2 border-blue-600 pb-4 font-medium">Find Doctors</a>
                <a href="#" className="text-gray-700 hover:text-blue-600 pb-4">Video Consult</a>
                <a href="#" className="text-gray-700 hover:text-blue-600 pb-4">Surgeries</a>
              </nav>
            </div>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <span className="bg-blue-600 text-white text-xs px-1 rounded">NEW</span>
                <span className="text-gray-700">For Corporates</span>
              </div>
              <span className="text-gray-700">For Providers</span>
            </div>
          </div>
        </div>
      </header>

      {/* Search Bar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex gap-4">
            <div className="flex items-center gap-2 flex-1 max-w-xs">
              <MapPin className="text-gray-400" size={20} />
              <Input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Location"
                className="border-gray-300"
              />
            </div>
            <div className="flex items-center gap-2 flex-1">
              <Search className="text-gray-400" size={20} />
              <Input
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                placeholder="Search specialty"
                className="border-gray-300"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-wrap gap-4 items-center">
            <Select value={filters.gender} onValueChange={(value) => setFilters({...filters, gender: value})}>
              <SelectTrigger className="w-32 bg-transparent border-white/30 text-white">
                <SelectValue placeholder="Gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="w-40 bg-transparent border-white/30 text-white">
                <SelectValue placeholder="Patient Stories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stories</SelectItem>
                <SelectItem value="high">High Rated</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filters.experience} onValueChange={(value) => setFilters({...filters, experience: value})}>
              <SelectTrigger className="w-32 bg-transparent border-white/30 text-white">
                <SelectValue placeholder="Experience" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="0-5">0-5 years</SelectItem>
                <SelectItem value="5-10">5-10 years</SelectItem>
                <SelectItem value="10+">10+ years</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
              All Filters
            </Button>

            <div className="ml-auto flex items-center gap-2">
              <span>Sort By</span>
              <Select value={filters.sortBy} onValueChange={(value) => setFilters({...filters, sortBy: value})}>
                <SelectTrigger className="w-32 bg-transparent border-white/30 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevance</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                  <SelectItem value="experience">Experience</SelectItem>
                  <SelectItem value="fee">Fee</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">
            {doctors.length} {specialty}s available in {location}, Bangalore
          </h1>
          <div className="flex items-center text-gray-600">
            <CheckCircle className="text-green-500 mr-2" size={16} />
            Book appointments with minimum wait-time & verified doctor details
          </div>
        </div>

        <div className="space-y-6">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex gap-4">
                  {doctor.clinicLogo ? (
                    <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <img src={doctor.clinicLogo} alt="Clinic" className="w-16 h-16 object-contain" />
                    </div>
                  ) : (
                    <img 
                      src={doctor.image} 
                      alt={doctor.name}
                      className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
                    />
                  )}
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-medium text-blue-600 mb-1">{doctor.name}</h3>
                    <p className="text-gray-600 mb-1">{doctor.specialty}</p>
                    <p className="text-gray-500 text-sm mb-2">{doctor.experience}</p>
                    <p className="text-gray-700 mb-2">{doctor.area}</p>
                    <p className="text-lg font-semibold mb-3">₹{doctor.consultationFee} Consultation Fees</p>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <div className="bg-green-500 text-white px-2 py-1 rounded text-sm font-medium">
                          <Star className="inline w-3 h-3 mr-1" />
                          {doctor.rating}%
                        </div>
                        <span className="text-gray-600 text-sm underline cursor-pointer">
                          {doctor.patientStories} Patient Stories
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 lg:w-64 flex-shrink-0">
                  {doctor.isAvailableToday && (
                    <div className="flex items-center text-green-600 text-sm">
                      <CheckCircle size={16} className="mr-2" />
                      Available Today
                    </div>
                  )}
                  
                  <Button className="bg-blue-500 hover:bg-blue-600 text-white">
                    Book Clinic Visit
                    <div className="text-xs mt-1">No Booking Fee</div>
                  </Button>
                  
                  <Button variant="outline" className="text-blue-500 border-blue-500 hover:bg-blue-50">
                    <Phone size={16} className="mr-2" />
                    Contact Clinic
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}