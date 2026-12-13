import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import type { Car } from '@/types/car';
import css from './CarCard.module.css';

interface CarCardProps {
  car: Car;
  isAboveFold: boolean;
  isLoadedMore: boolean;
}

const CarCard = ({ car, isAboveFold, isLoadedMore }: CarCardProps) => {
  const {
    id,
    img,
    brand,
    model,
    year,
    rentalPrice,
    rentalCompany,
    location,
    type,
    mileage,
  } = car;

  return (
    <li className={clsx(css.card, isLoadedMore && css.appear)}>
      <Image
        className={css.image}
        src={img}
        alt={`${brand} ${model}`}
        width={244}
        height={268}
        loading={isAboveFold ? 'eager' : 'lazy'}
      />
      <div className={css.heading}>
        <h2 className={css.name}>
          {brand} <span className={css.model}>{model}</span>, {year}
        </h2>
        <p className={css.name}>${rentalPrice}</p>
      </div>
      <div className={css.info}>
        <ul className={css.row}>
          <li className={css.item}>{location.city}</li>
          <li className={css.item}>{location.country}</li>
          <li className={css.item}>{rentalCompany}</li>
        </ul>
        <ul className={css.row}>
          <li className={css.item}>{type}</li>
          <li className={css.item}>{mileage.toLocaleString('uk-UA')} km</li>
        </ul>
      </div>
      <Link
        className={css.button}
        href={`/catalog/${id}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Read more
      </Link>
    </li>
  );
};

export default CarCard;
