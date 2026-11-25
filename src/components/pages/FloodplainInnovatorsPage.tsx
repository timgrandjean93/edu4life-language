import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useOrientation } from '../../hooks/useOrientation';

interface FloodplainInnovatorsPageProps {
  onHomeClick: () => void;
}

type CountryCode = 'bg' | 'sk' | 'be' | 'rs' | 'es' | 'ua' | 'se';

type Entry = {
  title: string;
  image: string;
  gallery?: string[];
  video?: string;
  pdf?: string;
  team: string;
  school: string;
  country: CountryCode;
  award?: string;
};

type Category = {
  id: 'boardGames' | 'movies' | 'models' | 'books';
  entries: Entry[];
};

const CATEGORIES: Category[] = [
  {
    id: 'boardGames',
    entries: [
      {
        title: 'Project Bulgaria',
        image: '/assets/contest/project-bulgaria.jpg',
        video: 'https://www.youtube.com/watch?v=4fMp0X4fqBQ',
        team: 'Peak Performers Masters/ Gibraltarians',
        school: 'Specialized High School of Mathematics and Natural Sciences “Nikola Obreshkov”',
        country: 'bg',
        award: 'bestBoardGame',
      },
      {
        title: 'Guardians of the Wetland',
        image: '/assets/contest/guardians-1.jpg',
        gallery: [
          '/assets/contest/guardians-1.jpg',
          '/assets/contest/guardians-2.jpg',
          '/assets/contest/guardians-3.jpg',
          '/assets/contest/guardians-4.jpg',
        ],
        team: 'Gymes',
        school: 'Grammar School of St Edith Stein',
        country: 'sk',
        award: 'mostDocumentedBoardGame',
      },
      {
        title: 'Wetlalands Labyrinth',
        image: '/assets/contest/labyrinth.jpg',
        video: 'https://youtu.be/db0WCf2Jsl0',
        team: '3STEM_AALST',
        school: 'Go Lyceum',
        country: 'be',
        award: 'mostInnovativeBoardGame',
      },
      {
        title: 'Captain Drop',
        image: '/assets/contest/captain-drop.jpg',
        video: 'https://youtu.be/HAtm4s7mRu0',
        team: 'Dragons from Kamenica',
        school: 'Primary School Jovan Jovanovic Zmaj',
        country: 'rs',
        award: 'mostCreativeBoardGame',
      },
      {
        title: 'Wetland Restore, Care, Thrive',
        image: '/assets/contest/restore-care.jpg',
        video: 'https://www.youtube.com/watch?v=yRbA5ksOY1I',
        team: 'Mokradníci',
        school: 'Základná škola s materskou školou Veľké Leváre',
        country: 'sk',
        award: 'mostOriginalBoardGame',
      },
    ],
  },
  {
    id: 'movies',
    entries: [
      {
        title: 'Donana Wetland',
        image: '/assets/contest/donana.jpg',
        video: 'https://www.youtube.com/watch?v=NmbN4zICJWA',
        team: 'Lotus',
        school: 'Fundación Myland',
        country: 'es',
        award: 'bestMovie',
      },
      {
        title: 'Animated Movie',
        image: '/assets/contest/animated.jpg',
        video: 'https://www.youtube.com/watch?v=qbHzoBqKdYM',
        team: 'Crne rode',
        school: 'Primary School Vuk Karadzic',
        country: 'rs',
        award: 'bestAnimatedMovie',
      },
      {
        title: 'Movie',
        image: '/assets/contest/movie.jpg',
        video: 'https://www.youtube.com/watch?v=ZhvFD4E1E3w',
        team: 'Restoration',
        school: 'School 81',
        country: 'ua',
      },
    ],
  },
  {
    id: 'models',
    entries: [
      {
        title: 'Flood Control',
        image: '/assets/contest/flood-control.jpg',
        video: 'https://www.youtube.com/watch?v=6x6TeKyFLmI',
        team: 'Nature lovers',
        school: 'Katedral skolan',
        country: 'se',
      },
      {
        title: 'Wetland Warriors',
        image: '/assets/contest/wetland-warriors.jpg',
        video: 'https://www.youtube.com/watch?v=EtJvQ-c6Q38',
        team: 'Wetland Warriors',
        school: 'Katedral skolan',
        country: 'se',
        award: 'bestWetlandModel',
      },
      {
        title: 'Lagoon',
        image: '/assets/contest/lagoon.jpg',
        video: 'https://www.youtube.com/watch?v=nPCGfHw5BcI',
        team: 'Wetland trees',
        school: 'Fundación Myland',
        country: 'es',
        award: 'mostCreativeWetlandModel',
      },
    ],
  },
  {
    id: 'books',
    entries: [
      {
        title: 'The adventurer Stork',
        image: '/assets/contest/stork.jpg',
        video: 'https://www.youtube.com/watch?v=6x6TeKyFLmI',
        pdf: 'https://restore4life.eu/wp-content/uploads/2026/11/The-adventurer-Stork-book-6-11-1-1.pdf',
        team: 'Primary Cycle 1',
        school: 'Myland Internacional school',
        country: 'es',
        award: 'bestPictureBook',
      },
      {
        title: 'Pipi The Pelican',
        image: '/assets/contest/pelican.jpg',
        pdf: 'https://restore4life.eu/wp-content/uploads/2026/11/Pelican-Project.pdf',
        team: 'Splash squad',
        school: 'III Primary School “Prof. Marin Drinov”',
        country: 'bg',
        award: 'mostOriginalPictureBook',
      },
      {
        title: 'The otter Vidy and the duck Zizy',
        image: '/assets/contest/otter.jpg',
        pdf: 'https://restore4life.eu/wp-content/uploads/2026/11/The-otter-Vidy-and-the-duck-Zizy-1.pdf',
        team: 'Splash squad',
        school: 'III Primary School “Prof. Marin Drinov”',
        country: 'bg',
        award: 'mostOriginalPictureBook',
      },
    ],
  },
];

const youtubeId = (url: string): string | null => {
  const match = url.match(/(?:youtu\.be\/|v=)([\w-]{11})/);
  return match?.[1] ?? null;
};

const COUNTRY_FLAGS: Record<CountryCode, string> = {
  bg: '🇧🇬',
  sk: '🇸🇰',
  be: '🇧🇪',
  rs: '🇷🇸',
  es: '🇪🇸',
  ua: '🇺🇦',
  se: '🇸🇪',
};

const EntryCard: React.FC<{ entry: Entry; isMobile: boolean }> = ({ entry, isMobile }) => {
  const { t } = useTranslation();
  const photos = entry.gallery ?? [entry.image];
  const [photoIndex, setPhotoIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const photo = photos[photoIndex] ?? entry.image;
  const videoId = entry.video ? youtubeId(entry.video) : null;

  const buttonStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: isMobile ? '10px 16px' : '12px 20px',
    backgroundColor: '#51727C',
    color: 'white',
    borderRadius: '999px',
    fontFamily: 'Comfortaa, sans-serif',
    fontWeight: 'bold',
    fontSize: isMobile ? '14px' : '15px',
    textDecoration: 'none',
    border: 'none',
    cursor: 'pointer',
  };

  const facts: Array<[string, string]> = [
    ['team', entry.team],
    ['school', entry.school],
    ['country', `${COUNTRY_FLAGS[entry.country]} ${t(`floodplainInnovatorsPage.countries.${entry.country}`)}`],
  ];

  return (
    <article
      style={{
        background: 'white',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: '0 10px 28px rgba(64, 106, 70, 0.12)',
        display: 'flex',
        flexDirection: 'column',
        border: '1px solid rgba(81, 114, 124, 0.12)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      }}
      onMouseEnter={(event) => {
        event.currentTarget.style.transform = 'translateY(-4px)';
        event.currentTarget.style.boxShadow = '0 16px 36px rgba(64, 106, 70, 0.18)';
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.transform = 'translateY(0)';
        event.currentTarget.style.boxShadow = '0 10px 28px rgba(64, 106, 70, 0.12)';
      }}
    >
      <div style={{ position: 'relative', background: '#e7eef2' }}>
        {playing && videoId ? (
          <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%' }}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
              title={entry.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
            />
          </div>
        ) : (
          <>
        <img
          src={photo}
          alt={entry.title}
          style={{ width: '100%', height: isMobile ? '200px' : '220px', objectFit: 'cover', display: 'block' }}
        />
        {videoId && (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={t('floodplainInnovatorsPage.seeVideo')}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '68px',
              height: '68px',
              borderRadius: '50%',
              border: '3px solid white',
              background: 'rgba(64, 106, 70, 0.92)',
              color: 'white',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 20px rgba(0, 0, 0, 0.25)',
            }}
          >
            <span style={{ marginLeft: '4px', fontSize: '22px', lineHeight: 1 }} aria-hidden>▶</span>
          </button>
        )}
        {photos.length > 1 && (
          <div style={{ position: 'absolute', bottom: '10px', left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: '8px' }}>
            {photos.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`${entry.title} ${index + 1}`}
                onClick={() => setPhotoIndex(index)}
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  background: index === photoIndex ? '#51727C' : 'rgba(255,255,255,0.85)',
                }}
              />
            ))}
          </div>
        )}
          </>
        )}
      </div>
      <div style={{ padding: isMobile ? '16px' : '18px 18px 20px', display: 'flex', flexDirection: 'column', gap: '14px', flex: 1 }}>
        {entry.award && (
          <span
            style={{
              alignSelf: 'flex-start',
              maxWidth: '100%',
              padding: '6px 10px',
              borderRadius: '999px',
              background: '#e7f2ea',
              color: '#406A46',
              fontFamily: 'Comfortaa, sans-serif',
              fontWeight: 'bold',
              fontSize: '12px',
              lineHeight: 1.35,
            }}
          >
            {t(`floodplainInnovatorsPage.awards.${entry.award}`)}
          </span>
        )}
        <h3
          style={{
            margin: 0,
            fontFamily: 'Comfortaa, sans-serif',
            fontWeight: 'bold',
            fontSize: isMobile ? '18px' : '20px',
            color: '#406A46',
            lineHeight: 1.3,
          }}
        >
          {entry.title}
        </h3>
        <dl
          style={{
            margin: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            padding: '12px',
            borderRadius: '12px',
            background: '#f4f8f6',
          }}
        >
          {facts.map(([label, value]) => (
            <div key={label} style={{ display: 'grid', gridTemplateColumns: '72px 1fr', gap: '8px', alignItems: 'baseline' }}>
              <dt style={{ fontFamily: 'Comfortaa, sans-serif', fontSize: '11px', fontWeight: 'bold', letterSpacing: '0.04em', textTransform: 'uppercase', color: '#7a9690', margin: 0 }}>
                {t(`floodplainInnovatorsPage.${label}`)}
              </dt>
              <dd style={{ fontFamily: 'Comfortaa, sans-serif', fontSize: '14px', color: '#406A46', margin: 0, lineHeight: 1.4 }}>
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {entry.video && (
            <a href={entry.video} target="_blank" rel="noreferrer" style={{ ...buttonStyle, backgroundColor: 'transparent', color: '#51727C', border: '2px solid #51727C' }}>
              {t('floodplainInnovatorsPage.openOnYouTube')}
            </a>
          )}
          {entry.pdf && (
            <a href={entry.pdf} target="_blank" rel="noreferrer" style={{ ...buttonStyle, backgroundColor: '#406A46' }}>
              {t('floodplainInnovatorsPage.readMore')}
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export const FloodplainInnovatorsPage: React.FC<FloodplainInnovatorsPageProps> = ({
  onHomeClick: _onHomeClick,
}) => {
  const { t } = useTranslation();
  const { isMobile } = useOrientation();

  React.useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    html.style.minHeight = '100vh';
    html.style.height = 'auto';
    body.style.minHeight = '100vh';
    body.style.height = 'auto';
    body.style.backgroundColor = '#dfebf5';
    body.style.backgroundImage = 'none';

    return () => {
      html.style.minHeight = '';
      html.style.height = '';
      body.style.minHeight = '';
      body.style.height = '';
      body.style.backgroundColor = '';
      body.style.backgroundImage = '';
    };
  }, []);

  return (
    <div className="relative w-full page-container" style={{ backgroundColor: '#dfebf5', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <div className="relative z-50" style={{ flexShrink: 0 }}>
        <div className="flex items-start justify-center" style={{ paddingTop: isMobile ? '8px' : '20px', paddingBottom: isMobile ? '12px' : '20px' }}>
          <div className="w-full max-w-6xl px-4">
            <div className="text-center">
              <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="main-title"
                style={{
                  fontFamily: 'Comfortaa, sans-serif',
                  fontSize: isMobile ? '30px' : '48px',
                  fontWeight: 'bold',
                  color: '#51727C',
                  margin: 0,
                  marginBottom: '12px',
                  textTransform: 'none',
                }}
              >
                {t('floodplainInnovatorsPage.title')}
              </motion.h1>
              <p
                style={{
                  margin: 0,
                  fontFamily: 'Comfortaa, sans-serif',
                  fontSize: isMobile ? '16px' : '22px',
                  fontWeight: 'bold',
                  color: '#406A46',
                }}
              >
                {t('floodplainInnovatorsPage.subtitle')}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10" style={{ flex: 1, paddingBottom: isMobile ? '48px' : '80px' }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="max-w-6xl mx-auto"
          style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '28px' : '40px' }}
        >
          <section
            style={{
              background: 'white',
              borderRadius: '16px',
              padding: isMobile ? '20px' : '32px 36px',
              boxShadow: '0 8px 24px rgba(81, 114, 124, 0.1)',
            }}
          >
            <h2
              style={{
                margin: '0 0 12px',
                fontFamily: 'Comfortaa, sans-serif',
                fontWeight: 'bold',
                fontSize: isMobile ? '22px' : '28px',
                color: '#51727C',
              }}
            >
              {t('floodplainInnovatorsPage.aboutTitle')}
            </h2>
            <p
              style={{
                margin: 0,
                fontFamily: 'Comfortaa, sans-serif',
                fontSize: isMobile ? '15px' : '17px',
                lineHeight: 1.7,
                color: '#406A46',
              }}
            >
              {t('floodplainInnovatorsPage.about')}
            </p>
          </section>

          <section
            style={{
              background: '#406A46',
              borderRadius: '16px',
              padding: isMobile ? '22px' : '36px 40px',
              boxShadow: '0 8px 24px rgba(64, 106, 70, 0.18)',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: 'Comfortaa, sans-serif',
                fontWeight: 'bold',
                fontSize: isMobile ? '22px' : '28px',
                color: 'white',
              }}
            >
              {t('floodplainInnovatorsPage.invitationTitle')}
            </h2>
            <p
              style={{
                margin: 0,
                fontFamily: 'Comfortaa, sans-serif',
                fontSize: isMobile ? '15px' : '17px',
                lineHeight: 1.7,
                color: 'white',
              }}
            >
              {t('floodplainInnovatorsPage.invitation')}
            </p>
            <p
              style={{
                margin: 0,
                fontFamily: 'Comfortaa, sans-serif',
                fontSize: isMobile ? '16px' : '18px',
                fontWeight: 'bold',
                lineHeight: 1.6,
                color: 'white',
              }}
            >
              {t('floodplainInnovatorsPage.invitationChallenge')}
            </p>
            <a
              href="https://restore4life.eu/contact-us/"
              target="_blank"
              rel="noreferrer"
              style={{
                alignSelf: 'flex-start',
                marginTop: '4px',
                display: 'inline-flex',
                alignItems: 'center',
                padding: isMobile ? '10px 16px' : '12px 20px',
                backgroundColor: 'white',
                color: '#406A46',
                borderRadius: '999px',
                fontFamily: 'Comfortaa, sans-serif',
                fontWeight: 'bold',
                fontSize: isMobile ? '14px' : '15px',
                textDecoration: 'none',
              }}
            >
              {t('floodplainInnovatorsPage.invitationAction')}
            </a>
          </section>

          <h2
            style={{
              margin: 0,
              textAlign: 'center',
              fontFamily: 'Comfortaa, sans-serif',
              fontWeight: 'bold',
              fontSize: isMobile ? '26px' : '34px',
              color: '#51727C',
            }}
          >
            {t('floodplainInnovatorsPage.results')}
          </h2>

          {CATEGORIES.map((category) => (
            <section key={category.id} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3
                style={{
                  margin: 0,
                  fontFamily: 'Comfortaa, sans-serif',
                  fontWeight: 'bold',
                  fontSize: isMobile ? '20px' : '24px',
                  color: '#406A46',
                }}
              >
                {t(`floodplainInnovatorsPage.categories.${category.id}`)}
              </h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(300px, 1fr))',
                  gap: '18px',
                }}
              >
                {category.entries.map((entry) => (
                  <EntryCard key={entry.title} entry={entry} isMobile={isMobile} />
                ))}
              </div>
            </section>
          ))}

          <p style={{ margin: 0, textAlign: 'center' }}>
            <a
              href="https://restore4life.eu/floodplain-innovators-contest/"
              target="_blank"
              rel="noreferrer"
              style={{
                fontFamily: 'Comfortaa, sans-serif',
                fontWeight: 'bold',
                fontSize: '15px',
                color: '#51727C',
              }}
            >
              {t('floodplainInnovatorsPage.source')}
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
};
