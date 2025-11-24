import React from 'react';
import { Card } from '@/components/ui/card';
import { Sparkles, Heart, Users, BookOpen } from 'lucide-react';
import Link from 'next/link';

const categories = [
  {
    id: 1,
    name: "Hamd",
    nameUrdu: "حمد",
    description: "Praise of Allah",
    icon: Sparkles,
    count: "250+ Naats",
    color: "from-emerald-500 to-teal-600",
    slug: "hamd",
  },
  {
    id: 2,
    name: "Naat",
    nameUrdu: "نعت",
    description: "Praise of Prophet Muhammad ﷺ",
    icon: Heart,
    count: "500+ Naats",
    color: "from-amber-500 to-orange-600",
    slug: "naat",
  },
  {
    id: 3,
    name: "Manqabat",
    nameUrdu: "منقبت",
    description: "Praise of Islamic Personalities",
    icon: Users,
    count: "180+ Naats",
    color: "from-blue-500 to-indigo-600",
    slug: "manqabat",
  },
  {
    id: 4,
    name: "Kalam-e-Ala Hazrat",
    nameUrdu: "کلامِ اعلیٰ حضرت",
    description: "Poetry of Imam Ahmed Raza Khan",
    icon: BookOpen,
    count: "150+ Kalams",
    color: "from-purple-500 to-pink-600",
    slug: "kalam-ala-hazrat",
  },
];

export default function CategoriesSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-islamic-green mb-4">
            Browse by Categories
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore our extensive collection organized by Islamic traditions
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => {
            const IconComponent = category.icon;

            return (
              <Link 
                key={category.id} 
                href={`/categories/${category.slug}`}
              >
                <Card className="group relative overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border-0">
                  
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-linear-to-br ${category.color} opacity-90 group-hover:opacity-100 transition-opacity`} />

                  {/* Content */}
                  <div className="relative p-8 text-white">

                    {/* Icon */}
                    <div className="mb-4 transform group-hover:scale-110 transition-transform">
                      <IconComponent className="w-12 h-12" />
                    </div>

                    {/* Urdu Name */}
                    <h3 className="text-3xl font-urdu mb-2 text-right">
                      {category.nameUrdu}
                    </h3>

                    {/* English Name */}
                    <h4 className="text-2xl font-bold mb-2">
                      {category.name}
                    </h4>

                    {/* Description */}
                    <p className="text-white/90 text-sm mb-4">
                      {category.description}
                    </p>

                    {/* Count */}
                    <p className="text-white/80 text-sm font-semibold">
                      {category.count}
                    </p>

                    {/* Arrow Icon */}
                    <div className="absolute bottom-4 right-4 transform translate-x-2 group-hover:translate-x-0 opacity-0 group-hover:opacity-100 transition-all">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
