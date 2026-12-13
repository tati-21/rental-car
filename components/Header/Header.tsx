'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import css from './Header.module.css';

const Header = () => {
  const pathname = usePathname();

  return (
    <header className={css.header}>
      <div className={css.container}>
        <Link href="/" aria-label="RentalCar home">
          <Image
            src="/images/logo.svg"
            alt="RentalCar"
            width={102}
            height={16}
          />
        </Link>
        <nav aria-label="Main navigation">
          <ul className={css.navigation}>
            <li>
              <Link
                className={clsx(css.link, pathname === '/' && css.active)}
                href="/"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                className={clsx(
                  css.link,
                  pathname === '/catalog' && css.active
                )}
                href="/catalog"
              >
                Catalog
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
