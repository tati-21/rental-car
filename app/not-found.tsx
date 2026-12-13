import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import css from './not-found.module.css';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page you are looking for does not exist',
};

const NotFound = () => {
  return (
    <section className={css.section}>
      <Image
        src="/images/no-cars@2x.png"
        alt="Magnifying glass over a car outline"
        width={414}
        height={388}
      />
      <h1 className={css.title}>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className={css.link} href="/catalog">
        View Catalog
      </Link>
    </section>
  );
};

export default NotFound;
