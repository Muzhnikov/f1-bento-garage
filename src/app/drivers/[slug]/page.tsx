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
  return {
    title: driver
      ? `${driver.name} ${driver.surname} | F1 Bento Garage`
      : 'Driver not found',
    description: driver?.description,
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
