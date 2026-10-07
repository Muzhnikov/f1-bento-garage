import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DriverPage from '@/components/drivers/DriverPage/DriverPage';
import { driversMock } from '@/data/drivers.mock';

export function generateStaticParams() {
  return driversMock.map((driver) => ({ slug: driver.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const driver = driversMock.find((item) => item.id === slug);

  if (!driver) {
    return {
      title: 'Driver not found',
      description: 'The requested Formula 1 driver profile was not found.',
    };
  }

  const name = `${driver.name} ${driver.surname}`;

  return {
    title: name,
    description: driver.description,
    alternates: {
      canonical: `/drivers/${driver.id}`,
    },
    openGraph: {
      title: `${name} | F1 Bento Garage`,
      description: driver.description,
      url: `/drivers/${driver.id}`,
      type: 'profile',
      images: [driver.career.at(-1)?.image ?? driver.image],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${name} | F1 Bento Garage`,
      description: driver.description,
      images: [driver.career.at(-1)?.image ?? driver.image],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = driversMock.findIndex((driver) => driver.id === slug);
  if (index < 0) notFound();
  const driver = driversMock[index];
  return (
    <DriverPage
      key={slug}
      driver={driver}
      previous={
        driversMock[(index - 1 + driversMock.length) % driversMock.length]
      }
      next={driversMock[(index + 1) % driversMock.length]}
    />
  );
}
