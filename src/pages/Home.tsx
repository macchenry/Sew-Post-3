import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Store, Trophy, Users, ArrowRight } from "lucide-react";

export function Home() {
  return (
    <div className="space-y-16">
      <section className="text-center space-y-6 max-w-3xl mx-auto py-8 sm:py-12 px-4 sm:px-0">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-tight text-stone-900 leading-tight">
          The Premier Fashion Competition Platform
        </h1>
        <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl mx-auto">
          Discover talented designers, vote for the best styles, and elevate the
          fashion community. Join multiple brands in showcasing the finest
          craftsmanship.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 w-full">
          <Link
            to="/competitions"
            className="w-full sm:w-auto bg-stone-900 text-white px-8 py-3.5 rounded-full text-sm font-medium tracking-wide hover:bg-stone-800 transition-colors"
          >
            Explore Competitions
          </Link>
          <Link
            to="/shops"
            className="w-full sm:w-auto bg-white text-stone-900 border border-stone-200 px-8 py-3.5 rounded-full text-sm font-medium tracking-wide hover:bg-stone-50 transition-colors"
          >
            Browse Shops
          </Link>
        </div>
      </section>

      <div className="w-full max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl relative h-[400px] sm:h-[500px]">
        <img loading="lazy" src="https://images.unsplash.com/photo-1548624313-0396c70e4aec?w=1600&q=80" alt="Fashion Show" className="w-full h-full object-cover" />
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 flex flex-col items-center text-center space-y-4">
          <div className="bg-stone-100 p-4 rounded-full">
            <Trophy className="w-8 h-8 text-stone-900" />
          </div>
          <h3 className="text-xl font-serif font-semibold">
            Active Competitions
          </h3>
          <p className="text-stone-600 text-sm">
            Join ongoing events and support your favorite designers by voting on
            their exclusive creations.
          </p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 flex flex-col items-center text-center space-y-4">
          <div className="bg-stone-100 p-4 rounded-full">
            <Store className="w-8 h-8 text-stone-900" />
          </div>
          <h3 className="text-xl font-serif font-semibold">Brand Showcases</h3>
          <p className="text-stone-600 text-sm">
            Explore dedicated profiles for shops and brands, viewing their
            collections and past competition entries.
          </p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 flex flex-col items-center text-center space-y-4">
          <div className="bg-stone-100 p-4 rounded-full">
            <Users className="w-8 h-8 text-stone-900" />
          </div>
          <h3 className="text-xl font-serif font-semibold">Community Driven</h3>
          <p className="text-stone-600 text-sm">
            The platform is powered by the community. Your votes directly impact
            the success of emerging designers.
          </p>
        </div>
      </section>
    </div>
  );
}
