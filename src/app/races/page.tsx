import RacesPage from '@/components/races/RacesPage/RacesPage';
import { racesMock } from '@/data/races.mock';

export default function Page() {
  return <RacesPage races={racesMock} />;
}
