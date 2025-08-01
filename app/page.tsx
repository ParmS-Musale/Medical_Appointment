'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Calendar, ShoppingCart, FileText, BookOpen, Users, Stethoscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Home() {
  const [location, setLocation] = useState('Bangalore');
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/doctors?location=${encodeURIComponent(location)}&specialty=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleSpecialtyClick = (specialty: string) => {
    setSearchQuery(specialty);
    router.push(`/doctors?location=${encodeURIComponent(location)}&specialty=${encodeURIComponent(specialty)}`);
  };

  const popularSearches = [
    'Dermatologist',
    'Pediatrician', 
    'Gynecologist/Obstetrician',
    'Other'
  ];

  const services = [
    { icon: Stethoscope, title: 'Consult with a doctor', desc: 'Book appointments' },
    { icon: ShoppingCart, title: 'Order Medicines', desc: 'Online pharmacy' },
    { icon: FileText, title: 'View medical records', desc: 'Health history' },
    { icon: Calendar, title: 'Book test', desc: 'Lab tests', badge: 'New' },
    { icon: BookOpen, title: 'Read articles', desc: 'Health insights' },
    { icon: Users, title: 'For healthcare providers', desc: 'Join our network' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 relative overflow-hidden">
      {/* Header */}
      <header className="bg-white shadow-sm relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center">
                <div className="text-2xl font-bold text-blue-600">practo</div>
              </div>
              <nav className="hidden md:flex space-x-8">
                <a href="#" className="text-blue-600 border-b-2 border-blue-600 pb-4 font-medium">Find Doctors</a>
                <a href="#" className="text-gray-700 hover:text-blue-600 pb-4">Video Consult</a>
                <a href="#" className="text-gray-700 hover:text-blue-600 pb-4">Surgeries</a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <span className="bg-blue-600 text-white text-xs px-1 rounded">NEW</span>
                <span className="text-gray-700">For Corporates</span>
              </div>
              <span className="text-gray-700">For Providers</span>
              <span className="text-gray-700">Security & help</span>
              <span className="text-gray-700">Login / Signup</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative z-10 pt-20 pb-32">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-8 leading-tight">
            Your home for health
          </h1>
          
          <div className="mb-8">
            <h2 className="text-2xl text-white mb-6">Find and Book</h2>
            
            {/* Search Form */}
            <div className="bg-white rounded-lg p-4 shadow-xl max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <MapPin className="text-gray-400 flex-shrink-0" size={20} />
                  <Input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Location"
                    className="border-0 text-lg focus:ring-0"
                  />
                </div>
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <Search className="text-gray-400 flex-shrink-0" size={20} />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search doctors, clinics, hospitals, etc."
                    className="border-0 text-lg focus:ring-0"
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  />
                </div>
              </div>
            </div>

            {/* Popular Searches */}
            <div className="mt-6">
              <p className="text-white/80 mb-4">Popular searches:</p>
              <div className="flex flex-wrap justify-center gap-3">
                {popularSearches.map((specialty) => (
                  <Button
                    key={specialty}
                    variant="outline"
                    className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                    onClick={() => handleSpecialtyClick(specialty)}
                  >
                    {specialty}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8">
            {services.map((service, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="relative mb-4">
                  <div className="w-16 h-16 mx-auto bg-blue-50 rounded-full flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                    <service.icon className="text-blue-600" size={24} />
                  </div>
                  {service.badge && (
                    <span className="absolute -top-1 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                      {service.badge}
                    </span>
                  )}
                </div>
                <h3 className="font-medium text-gray-900 mb-1">{service.title}</h3>
                <p className="text-sm text-gray-500">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Background Illustrations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500/20 rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-yellow-400/30 rounded-full"></div>
        <div className="absolute bottom-40 left-20 w-20 h-20 bg-blue-400/20 rounded-full"></div>
        <div className="absolute bottom-20 right-40 w-16 h-16 bg-orange-400/30 rounded-full"></div>
      </div>
    </div>
  );
}