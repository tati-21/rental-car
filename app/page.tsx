import Image from 'next/image';
import Link from 'next/link';
import css from './page.module.css';

export default function Home() {
  return (
    <section className={css.hero}>
      <Image
        className={css.image}
        src="/images/hero@2x.jpg"
        alt=""
        width={1440}
        height={696}
        sizes="100vw"
        priority
      />
      <div className={css.content}>
        <h1 className={css.title}>Find your perfect rental car</h1>
        <p className={css.text}>
          Reliable and budget-friendly rentals for any journey
        </p>
        <Link className={css.button} href="/catalog">
          View Catalog
        </Link>
      </div>
    </section>
  );
}
