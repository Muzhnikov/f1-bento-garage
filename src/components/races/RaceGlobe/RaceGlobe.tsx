'use client';

import { ChevronLeft, ChevronRight, Flag, Route } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import {
  MapArc,
  type MapArcDatum,
  MapControls,
  Map as MapcnMap,
  MapMarker,
  MapPopup,
  type MapRef,
  MarkerContent,
  MarkerLabel,
  MarkerTooltip,
} from '@/components/ui/map';
import type { Race } from '@/types/race';
import styles from './RaceGlobe.module.css';

interface RaceGlobeProps {
  races: Race[];
}

const CIRCUIT_COORDINATES: Record<string, [number, number]> = {
  australia: [144.968, -37.85],
  china: [121.22, 31.3389],
  japan: [136.541, 34.8431],
  bahrain: [50.5106, 26.0325],
  'saudi-arabia': [39.1044, 21.6319],
  miami: [-80.2389, 25.9581],
  canada: [-73.5228, 45.5006],
  monaco: [7.4206, 43.7347],
  barcelona: [2.2611, 41.57],
  austria: [14.7647, 47.2197],
  'great-britain': [-1.0169, 52.0786],
  belgium: [5.9714, 50.4372],
  hungary: [19.2486, 47.5789],
  netherlands: [4.5409, 52.3888],
  italy: [9.2811, 45.6156],
  madrid: [-3.6164, 40.4634],
  azerbaijan: [49.8533, 40.3725],
  singapore: [103.864, 1.2914],
  'united-states': [-97.6411, 30.1328],
  mexico: [-99.0907, 19.4042],
  brazil: [-46.6997, -23.7036],
  'las-vegas': [-115.1739, 36.1147],
  qatar: [51.4542, 25.49],
  'abu-dhabi': [54.6031, 24.4672],
};

const padRound = (round: number) => String(round).padStart(2, '0');

export default function RaceGlobe({ races }: RaceGlobeProps) {
  const mapRef = useRef<MapRef>(null);
  const [activeId, setActiveId] = useState(races[0]?.id ?? '');
  const [showPopup, setShowPopup] = useState(true);

  const mappedRaces = useMemo(
    () => races.filter((race) => CIRCUIT_COORDINATES[race.id]),
    [races],
  );
  const activeIndex = Math.max(
    0,
    mappedRaces.findIndex((race) => race.id === activeId),
  );
  const activeRace = mappedRaces[activeIndex];

  const seasonArcs = useMemo<MapArcDatum[]>(
    () =>
      mappedRaces.slice(0, -1).map((race, index) => ({
        id: `${race.id}-${mappedRaces[index + 1].id}`,
        from: CIRCUIT_COORDINATES[race.id],
        to: CIRCUIT_COORDINATES[mappedRaces[index + 1].id],
      })),
    [mappedRaces],
  );

  if (!activeRace) return null;

  const activeCoordinates = CIRCUIT_COORDINATES[activeRace.id];

  const selectRace = (index: number) => {
    const nextIndex = (index + mappedRaces.length) % mappedRaces.length;
    const nextRace = mappedRaces[nextIndex];
    const nextCoordinates = CIRCUIT_COORDINATES[nextRace.id];

    setActiveId(nextRace.id);
    setShowPopup(true);
    mapRef.current?.flyTo({
      center: nextCoordinates,
      zoom: 1.65,
      duration: 1100,
      essential: true,
    });
  };

  return (
    <section className={styles.section} aria-labelledby='race-globe-title'>
      <div className={styles.heading}>
        <div>
          <span className={styles.kicker}>
            <Route aria-hidden='true' /> 2026 world tour
          </span>
          <h1 id='race-globe-title'>
            Around the world in {mappedRaces.length} races
          </h1>
        </div>
        <p>
          Follow the championship route, rotate the globe and select a Grand
          Prix to see the race details.
        </p>
      </div>

      <div className={styles.globeCard}>
        <div className={styles.mapViewport}>
          <MapcnMap
            ref={mapRef}
            theme='dark'
            center={[18, 18]}
            zoom={1.18}
            minZoom={0.8}
            maxZoom={5}
            projection={{ type: 'globe' }}
            dragRotate
            touchPitch={false}
            cooperativeGestures={false}
          >
            <MapArc
              data={seasonArcs}
              curvature={0.18}
              samples={80}
              paint={{
                'line-color': '#4f86ff',
                'line-width': 1.35,
                'line-opacity': 0.72,
                'line-dasharray': [2, 2],
              }}
              interactive={false}
            />

            {mappedRaces.map((race, index) => {
              const [longitude, latitude] = CIRCUIT_COORDINATES[race.id];
              const isActive = race.id === activeRace.id;

              return (
                <MapMarker
                  key={race.id}
                  longitude={longitude}
                  latitude={latitude}
                  onClick={() => selectRace(index)}
                >
                  <MarkerContent className={styles.markerRoot}>
                    <span
                      className={isActive ? styles.markerActive : styles.marker}
                      aria-hidden='true'
                    />
                    {isActive && (
                      <MarkerLabel
                        position='top'
                        className={styles.markerLabel}
                      >
                        {race.shortName}
                      </MarkerLabel>
                    )}
                  </MarkerContent>
                  {!isActive && (
                    <MarkerTooltip className={styles.tooltip}>
                      <strong>{race.shortName}</strong>
                      <span>{race.circuit}</span>
                    </MarkerTooltip>
                  )}
                </MapMarker>
              );
            })}

            {showPopup && (
              <MapPopup
                longitude={activeCoordinates[0]}
                latitude={activeCoordinates[1]}
                offset={22}
                closeButton
                closeOnClick={false}
                onClose={() => setShowPopup(false)}
                className={styles.popup}
              >
                <div className={styles.popupTopline}>
                  <span>Round {padRound(activeRace.round)}</span>
                  <span>{activeRace.date}</span>
                </div>
                <strong>{activeRace.shortName}</strong>
                <p>{activeRace.circuit}</p>
                <div className={styles.popupStats}>
                  <span>{activeRace.location}</span>
                  <span>{activeRace.laps} laps</span>
                </div>
              </MapPopup>
            )}

            <MapControls
              position='bottom-right'
              showCompass
              showZoom
              showFullscreen
            />
          </MapcnMap>

          <div className={styles.mapTopline}>
            <span>
              <Flag aria-hidden='true' /> {mappedRaces.length} Grand Prix
            </span>
            <span>Drag to rotate · Scroll to zoom</span>
          </div>
        </div>

        <div className={styles.raceSwitcher}>
          <button
            type='button'
            onClick={() => selectRace(activeIndex - 1)}
            aria-label='Previous Grand Prix'
          >
            <ChevronLeft aria-hidden='true' />
          </button>
          <div className={styles.activeRace}>
            <span>
              {padRound(activeRace.round)} / {padRound(mappedRaces.length)}
            </span>
            <strong>{activeRace.shortName} Grand Prix</strong>
            <small>{activeRace.date}</small>
          </div>
          <button
            type='button'
            onClick={() => selectRace(activeIndex + 1)}
            aria-label='Next Grand Prix'
          >
            <ChevronRight aria-hidden='true' />
          </button>
        </div>
      </div>
    </section>
  );
}
