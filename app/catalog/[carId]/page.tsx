import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { isAxiosError } from 'axios';
import {
  BsCalendar2Week,
  BsCarFront,
  BsCheckCircle,
  BsFuelPump,
  BsGear,
} from 'react-icons/bs';
import { IoLocationOutline } from 'react-icons/io5';
import { PiRoadHorizon } from 'react-icons/pi';
import BookingForm from '@/components/BookingForm/BookingForm';
import { fetchCarById } from '@/lib/api';
import type { Car } from '@/types/car';
import css from './page.module.css';

interface CarPageProps {
  params: Promise<{ carId: string }>;
}

const getCar = async (carId: string): Promise<Car> => {
  try {
    return await fetchCarById(carId);
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 404) {
      notFound();
    }
    throw error;
  }
};

export const generateMetadata = async ({
  params,
}: CarPageProps): Promise<Metadata> => {
  const { carId } = await params;
  const { brand, model, year, description, img } = await getCar(carId);
  const title = `${brand} ${model}, ${year}`;

  return {
    title,
    description,
    openGraph: {
      title: `${title} | RentalCar`,
      description,
      url: `/catalog/${carId}`,
      siteName: 'RentalCar',
      images: [{ url: img, alt: title }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | RentalCar`,
      description,
      images: [img],
    },
  };
};

const CarPage = async ({ params }: CarPageProps) => {
  const { carId } = await params;
  const car = await getCar(carId);

  return (
    <section className={css.section}>
      <div className={css.container}>
        <div className={css.column}>
          <Image
            className={css.image}
            src={car.img}
            alt={`${car.brand} ${car.model}`}
            width={640}
            height={512}
            loading="eager"
          />
          <BookingForm carId={car.id} />
        </div>

        <div className={css.details}>
          <div className={css.heading}>
            <h1 className={css.title}>
              {car.brand} {car.model}, {car.year}
            </h1>
            <p className={css.article}>Article: {car.stockNumber}</p>
          </div>
          <p className={css.location}>
            <IoLocationOutline className={css.icon} aria-hidden="true" />
            {car.location.city}, {car.location.country}
          </p>
          <p className={css.price}>${car.rentalPrice}</p>
          <p className={css.description}>{car.description}</p>

          <div className={css.group}>
            <h2 className={css.subtitle}>Rental Conditions:</h2>
            <ul className={css.list}>
              {car.rentalConditions.map(condition => (
                <li key={condition} className={css.item}>
                  <BsCheckCircle className={css.icon} aria-hidden="true" />
                  {condition}
                </li>
              ))}
            </ul>
          </div>

          <div className={css.group}>
            <h2 className={css.subtitle}>Car Specifications:</h2>
            <ul className={css.list}>
              <li className={css.item}>
                <BsCalendar2Week className={css.icon} aria-hidden="true" />
                Year: {car.year}
              </li>
              <li className={css.item}>
                <BsCarFront className={css.icon} aria-hidden="true" />
                Type: {car.type}
              </li>
              <li className={css.item}>
                <BsFuelPump className={css.icon} aria-hidden="true" />
                Fuel Consumption: {car.fuelConsumption}
              </li>
              <li className={css.item}>
                <BsGear className={css.icon} aria-hidden="true" />
                Engine: {car.engine}
              </li>
              <li className={css.item}>
                <PiRoadHorizon className={css.icon} aria-hidden="true" />
                Mileage: {car.mileage} km
              </li>
            </ul>
          </div>

          <div className={css.group}>
            <h2 className={css.subtitle}>Features</h2>
            <ul className={css.list}>
              {car.features.map(feature => (
                <li key={feature} className={css.item}>
                  <BsCheckCircle className={css.icon} aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CarPage;
