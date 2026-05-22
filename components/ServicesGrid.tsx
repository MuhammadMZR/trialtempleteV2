"use client";

import Link from "next/link";
import { services } from "@/lib/services-data";

export default function ServicesGrid() {
  return (
    <section className="relative bg-[#051A3D] py-24 md:py-32 overflow-hidden">
      
      {/* Background ambient glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gold/5 rounded-full blur-[200px]" />
      </div>

      {/* Grid Content */}
      <div className="relative max-w-7xl mx-auto px-6 z-10">
        
        {/* Centered Title */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold tracking-widest text-white uppercase leading-tight">
            Visuals Built for <br className="hidden md:block" /> Legal Impact
          </h2>
        </div>

        {/* 3-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <Link
              key={i}
              href={`/services/${service.slug}`}
              className="group bg-[#0a2550] border border-white/5 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.4)] hover:border-gold/20 hover:shadow-[0_0_40px_rgba(210,155,45,0.15)] transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                {/* Image Container with Top-Left Badge */}
                <div className="relative h-[240px] overflow-hidden bg-[#071e3d]/50 flex items-center justify-center">
                  
                  {/* Number Badge */}
                  <span className="absolute top-5 left-5 z-20 w-8 h-8 border border-gold/40 text-gold rounded-full flex items-center justify-center font-bold text-xs bg-[#051A3D]/90 backdrop-blur-sm shadow-[0_0_15px_rgba(210,155,45,0.15)]">
                    {service.num}
                  </span>

                  {/* Gradient Overlay to blend the image bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a2550] via-transparent to-transparent z-10" />

                  {/* 3D Asset Image */}
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Card Content */}
                <div className="p-6 md:p-8 flex flex-col">
                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white tracking-wide mb-4 group-hover:text-gold transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  {/* Description with Left Border */}
                  <p className="text-sm md:text-base text-white/70 leading-relaxed border-l-2 border-gold/40 pl-4">
                    {service.desc}
                  </p>
                </div>
              </div>

              {/* View Details Link */}
              <div className="p-6 md:p-8 pt-0 mt-auto">
                <div className="text-gold/80 group-hover:text-gold transition-colors duration-300 text-xs font-bold tracking-widest uppercase">
                  VIEW DETAILS &gt;
                </div>
              </div>

            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
