import React, { useState } from 'react';
import Hero from './components/Hero';
import CrewSelection from './components/CrewSelection';
import RouteTimeline from './components/RouteTimeline';
import StopCard from './components/StopCard';
import Stats from './components/Stats';
import Footer from './components/Footer';

/* import placeholder images */
import fabriceAvatar from './assets/crew/fabrice.svg';
import noelAvatar from './assets/crew/noel.svg';
import niggiAvatar from './assets/crew/niggi.svg';
import gianAvatar from './assets/crew/gian.svg';

import stop1 from './assets/stops/stop-1.svg';
import stop2 from './assets/stops/stop-2.svg';
import stop3 from './assets/stops/stop-3.svg';
import stop4 from './assets/stops/stop-4.svg';
import stop5 from './assets/stops/stop-5.svg';

export default function App() {
  const crew = [
    {
      id: 'fabrice',
      name: 'Fabrice',
      role: 'Der Fahrer',
      avatar: fabriceAvatar,
      description: 'Steuert den Camper mit stoischer Gelassenheit—und sorgt dafür, dass der Kaffee nie ausgeht.',
      badges: ['Roadtrip-Pro', 'Navigation', 'Meister der Playlist']
    },
    {
      id: 'noel',
      name: 'Noel',
      role: 'Der Arzt',
      avatar: noelAvatar,
      description: 'Verband davon, dass wir alle heil bleiben — soweit Musik und Marshmallows das zulassen.',
      badges: ['Erste Hilfe', 'Gelassen', 'Kühler Kopf']
    },
    {
      id: 'niggi',
      name: 'Niggi',
      role: 'Der Vielfältige',
      avatar: niggiAvatar,
      description: 'Packt alles, was man nicht braucht — und genau das macht die besten Geschichten aus.',
      badges: ['Improvisation', 'Koch', 'Multitool']
    },
    {
      id: 'gian',
      name: 'Gian',
      role: 'Der Kluge',
      avatar: gianAvatar,
      description: 'Kennt die Fakten, Zahlen und die besten Umwege. Macht aus jedem Plan ein kleines Kunstwerk.',
      badges: ['Planung', 'Wissen', 'Schlaue Sprüche']
    }
  ];

  const stops = [
    { id: 1, title: 'Start: Morgenkaffee', location: 'Heimatcamp', img: stop1, text: 'Begrüßung, Kaffee, letzte Packliste. Guten Morgen, Roadtrip!' },
    { id: 2, title: 'Seeblick', location: 'Blaue Lagune', img: stop2, text: 'Kurzer Spaziergang, Foto‑Stop und vielleicht ein Keks.' },
    { id: 3, title: 'Waldpfad', location: 'Moss Grove', img: stop3, text: 'Picknick unter alten Bäumen — Niggi liebt solche Plätze.' },
    { id: 4, title: 'Klippen', location: 'Sunset Point', img: stop4, text: 'Sonnenuntergang, tiefe Gespräche, gute Musik.' },
    { id: 5, title: 'Ziel: Lagerfeuer', location: 'Campfire Bay', img: stop5, text: 'Abendessen, Sternenhimmel und eure besten Anekdoten.' }
  ];

  const [activeCrew, setActiveCrew] = useState(crew[0].id);
  const [activeStop, setActiveStop] = useState(stops[0].id);

  const selectedCrew = crew.find(c => c.id === activeCrew);
  const selectedStop = stops.find(s => s.id === activeStop);

  return (
    <div className="min-h-screen px-6 py-10 md:py-14 lg:py-20">
      <div className="max-w-6xl mx-auto">
        <Hero />
        <section className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-1">
            <div className="card p-6">
              <h3 className="text-sm text-muted uppercase tracking-wide">Crew</h3>
              <CrewSelection
                crew={crew}
                active={activeCrew}
                onSelect={id => setActiveCrew(id)}
                className="mt-4"
              />
              <div className="mt-6 p-4 rounded-2xl bg-white/40 backdrop-blur-sm border border-white/20">
                <div className="flex items-center gap-4">
                  <img src={selectedCrew.avatar} alt={selectedCrew.name} className="w-16 h-16 rounded-2xl shadow-lg" />
                  <div>
                    <div className="text-lg font-semibold">{selectedCrew.name}</div>
                    <div className="text-sm text-muted">{selectedCrew.role}</div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{selectedCrew.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedCrew.badges.map(b => (
                    <span key={b} className="px-3 py-1 rounded-full text-xs bg-primary-50 text-primary-500/95 shadow-sm">{b}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 card p-6">
              <h4 className="text-sm text-muted uppercase tracking-wide">Tour-Facts</h4>
              <Stats />
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="card p-6">
              <h4 className="text-sm text-muted uppercase tracking-wide">Route</h4>
              <p className="mt-2 text-sm text-muted">Eine visuelle Übersicht der Reise — stoppe an den Punkten, um Details zu sehen.</p>
              <RouteTimeline stops={stops} activeStop={activeStop} onSelect={id => setActiveStop(id)} />
            </div>

            <div className="mt-6">
              <StopCard stop={selectedStop} />
            </div>
          </div>
        </section>

        <Footer className="mt-12" />
      </div>
    </div>
  );
}
