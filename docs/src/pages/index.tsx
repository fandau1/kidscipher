// src/pages/index.tsx
import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from '../css/index.module.css';
import BaseCipherDemo from '../components/CipherDemo/base/BaseCipherDemo';
import {
  AffineCipher,
  ChineseCipher,
  FractionCipher,
  MobileCipher,
  MorseCodeCipher,
  PolandCrossCipher,
  ShiftAlphabetCipher,
  SmallCrossCipher,
} from '../../../dist/index.esm';
import CodeBlock from '@theme/CodeBlock';
import fontTTF from '../../../dist/assets/Kidscipher.ttf';
import fontWOFF from '../../../dist/assets/Kidscipher.woff';
import fontWOFF2 from '../../../dist/assets/Kidscipher.woff2';

const DEMO_CIPHERS = [
  {
    id: 'cross_poland',
    name: 'Poland Cross',
    icon: '',
    cipher: new PolandCrossCipher(),
  },
  {
    id: 'morse',
    name: 'Morse Code',
    icon: '',
    cipher: new MorseCodeCipher(),
  },
  {
    id: 'caesar',
    name: 'Caesar',
    icon: '',
    cipher: new ShiftAlphabetCipher(3),
  },
  {
    id: 'affine',
    name: 'Affine',
    icon: '',
    cipher: new AffineCipher(5, 8),
  },
  { id: 'chinese', name: 'Chinese', icon: '', cipher: new ChineseCipher() },
  { id: 'mobile', name: 'Mobile', icon: '', cipher: new MobileCipher() },
];
const CODE_EXAMPLE = `import { ShiftAlphabetCipher, MorseCodeCipher } from 'kidscipher';

// Caesar Cipher with shift of 3
const caesar = new ShiftAlphabetCipher(3);
const encoded = caesar.encode('Hello World');
console.log(encoded); // "Khoor Zruog"

// Morse Code
const morse = new MorseCodeCipher();
const secret = morse.encode('SOS');
console.log(secret); // "... --- ..."`;

export default function Home() {
  const { i18n } = useDocusaurusContext();
  const isCzech = i18n.currentLocale === 'cs';
  const defaultHomePath = useBaseUrl('/');
  const czechHomePath = useBaseUrl('/cs/');
  const [selectedCipher, setSelectedCipher] = useState(DEMO_CIPHERS[0]);
  const copy = isCzech
    ? {
        title: 'Šifry online',
        description:
          'Zašifrujte zprávu nebo ji rozluštěte. Vyzkoušejte Caesarovu šifru, Malý kříž, číselnou šifru (A1Z26) a Morseovu abecedu.',
        heroSubtitle:
          'Zašifrujte text, rozluštěte zprávu a objevte klasické šifry.',
        explore: 'Zobrazit další šifry',
        apiTitle: 'Knihovna pro JavaScript',
        apiSubtitle:
          'Lehká TypeScript knihovna bez závislostí pro výuku, hry i projekty.',
        zeroDependencies: 'Bez závislostí',
        zeroDependenciesText: 'Přidejte ji do projektu bez dalších balíčků.',
        typescript: 'Navrženo pro TypeScript',
        typescriptText: 'Typy a našeptávání usnadňují práci se šiframi.',
        universal: 'Prohlížeč i Node.js',
        universalText: 'Používejte ji ve webových aplikacích i na serveru.',
        fontTitle: 'Vlastní písmo pro šifrovací symboly',
        fontSubtitle: 'Zobrazte zašifrovaný text jako grafické symboly.',
        downloadTtf: 'Stáhnout TTF',
        downloadWoff: 'Stáhnout WOFF',
        downloadWoff2: 'Stáhnout WOFF2',
        fontDescription:
          'Písmo Kidscipher převádí výstup vybraných šifer na symboly pro hry a pracovní listy.',
        demoNames: {
          cross_poland: 'Polský kříž',
          morse: 'Morseova abeceda',
          caesar: 'Caesarova šifra',
          affine: 'Afinní šifra',
          chinese: 'Čínština',
          mobile: 'Mobilní šifra',
        },
      }
    : {
        title: 'Kidscipher — Educational Ciphers and Online Cipher Tools',
        description:
          'Try free online cipher tools: Caesar cipher, Morse code, Pigpen cipher, and more. Encode and decode secret messages or use the Kidscipher npm library.',
        heroSubtitle:
          'Explore classic ciphers, encode text online, and create secret messages for learning and play.',
        explore: 'Show more ciphers',
        apiTitle: 'Easy-to-Use JavaScript API',
        apiSubtitle:
          'A lightweight, dependency-free TypeScript library for learning, games, and projects.',
        zeroDependencies: 'Zero Dependencies',
        zeroDependenciesText:
          'The library is self-contained and lightweight, making it easy to add to your project.',
        typescript: 'TypeScript First',
        typescriptText:
          'Types and editor autocomplete make every cipher straightforward to use.',
        universal: 'Browser and Node.js',
        universalText:
          'Use the same cipher tools in web applications and on the server.',
        fontTitle: 'Custom Font for Cipher Symbols',
        fontSubtitle:
          'Render encoded text as symbols for cipher games, worksheets, and escape rooms.',
        downloadTtf: 'Download TTF',
        downloadWoff: 'Download WOFF',
        downloadWoff2: 'Download WOFF2',
        fontDescription:
          'The Kidscipher font turns selected cipher output into graphical symbols. Use it to create puzzles, cipher games, and educational materials.',
        demoNames: {
          cross_poland: 'Poland Cross',
          morse: 'Morse Code',
          caesar: 'Caesar',
          affine: 'Affine',
          chinese: 'Chinese',
          mobile: 'Mobile',
        },
      };
  const demoNames: Record<string, string> = copy.demoNames;
  const codeExample = isCzech
    ? `import { ShiftAlphabetCipher, MorseCodeCipher } from 'kidscipher';

// Caesarova šifra s posunem 3
const caesar = new ShiftAlphabetCipher(3);
const encoded = caesar.encode('Hello World');
console.log(encoded); // "Khoor Zruog"

// Morseova abeceda
const morse = new MorseCodeCipher();
const secret = morse.encode('SOS');
console.log(secret); // "... --- ..."`
    : CODE_EXAMPLE;

  useEffect(() => {
    // The dev server serves a single locale, so redirecting to /cs/ would 404.
    if (process.env.NODE_ENV !== 'production') return;

    const detectionKey = 'kidscipher-language-detected';
    if (sessionStorage.getItem(detectionKey)) return;
    sessionStorage.setItem(detectionKey, 'true');

    const currentPath = window.location.pathname.endsWith('/')
      ? window.location.pathname
      : `${window.location.pathname}/`;
    if (currentPath !== defaultHomePath || isCzech) return;
    if (document.referrer.startsWith(window.location.origin)) return;

    const browserLanguages = navigator.languages?.length
      ? navigator.languages
      : [navigator.language];
    const prefersCzech = browserLanguages.some((language) =>
      /^cs(?:-|$)/i.test(language),
    );

    if (prefersCzech) window.location.replace(czechHomePath);
  }, [czechHomePath, defaultHomePath, isCzech]);

  const appShowcase = () => {
    return (
      <div className={styles.demoContainer}>
        <div className={styles.cipherSelector}>
          {DEMO_CIPHERS.map((cipher) => (
            <button
              key={cipher.id}
              className={clsx(
                styles.cipherButton,
                selectedCipher.id === cipher.id && styles.cipherButtonActive,
              )}
              onClick={() => setSelectedCipher(cipher)}
            >
              <span className={styles.cipherIcon}>{cipher.icon}</span>
              <span className={styles.cipherName}>{demoNames[cipher.id]}</span>
            </button>
          ))}
        </div>
        <BaseCipherDemo cipher={selectedCipher.cipher} />
      </div>
    );
  };

  return (
    <Layout title={copy.title} description={copy.description}>
      {/* Hero Section */}
      <header className={clsx('hero', styles.heroBanner)}>
        <div className="container">
          <h1 className="hero__title">Kidscipher</h1>
          <p className="hero__subtitle">{copy.heroSubtitle}</p>
          <div className={styles.buttons}>
            <Link
              className={clsx('button button--lg', styles.cipherListButton)}
              to="/cipher/substitution/shift/alphabet"
            >
              {copy.explore} <span aria-hidden="true">→</span>
            </Link>
          </div>
          {appShowcase()}
        </div>
      </header>

      <main>
        {/* Section 1: Easy to Use API */}
        <section className={styles.apiSection}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <h2>{copy.apiTitle}</h2>
              <p className={styles.sectionSubtitle}>{copy.apiSubtitle}</p>
            </div>

            <div className={styles.apiContent}>
              <div className={styles.apiFeatures}>
                <div className={styles.featureItem}>
                  <div className={styles.featureIcon}></div>
                  <h3>{copy.zeroDependencies}</h3>
                  <p>{copy.zeroDependenciesText}</p>
                </div>
                <div className={styles.featureItem}>
                  <div className={styles.featureIcon}></div>
                  <h3>{copy.typescript}</h3>
                  <p>{copy.typescriptText}</p>
                </div>
                <div className={styles.featureItem}>
                  <div className={styles.featureIcon}></div>
                  <h3>{copy.universal}</h3>
                  <p>{copy.universalText}</p>
                </div>
              </div>

              <div className={styles.codeShowcase}>
                <div className={styles.codeHeader}>
                  <span className={styles.codeDot}></span>
                  <span className={styles.codeDot}></span>
                  <span className={styles.codeDot}></span>
                  <span className={styles.codeTitle}>example.ts</span>
                </div>
                <CodeBlock language="typescript">{codeExample}</CodeBlock>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Custom Font Support */}
        <section className={styles.fontSection}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <h2>{copy.fontTitle}</h2>
              <p className={styles.sectionSubtitle}>{copy.fontSubtitle}</p>
            </div>

            <div className={styles.fontDownloads}>
              <a
                href={fontTTF}
                download="Kidscipher.ttf"
                className={styles.fontDownloadButton}
              >
                {copy.downloadTtf}
              </a>
              <a
                href={fontWOFF}
                download="Kidscipher.woff"
                className={styles.fontDownloadButton}
              >
                {copy.downloadWoff}
              </a>
              <a
                href={fontWOFF2}
                download="Kidscipher.woff2"
                className={styles.fontDownloadButton}
              >
                {copy.downloadWoff2}
              </a>
            </div>

            <div className={styles.fontShowcase}>
              <p className={styles.fontDescription}>{copy.fontDescription}</p>

              <div className={styles.fontExamples}>
                <div className={styles.fontExample}>
                  <div className={styles.fontLabel}>
                    {isCzech ? 'Polský kříž' : 'Poland Cross Cipher'}
                  </div>
                  <div
                    className={styles.fontDisplay}
                    style={{ fontFamily: 'kidscipher' }}
                  >
                    {new PolandCrossCipher().encode(
                      'a b c d e f g h i j k l m n o p q r s t u v w x y z',
                    )}
                  </div>
                </div>
                <div className={styles.fontExample}>
                  <div className={styles.fontLabel}>
                    {isCzech ? 'Malý kříž' : 'Small Cross Cipher'}
                  </div>
                  <div
                    className={styles.fontDisplay}
                    style={{ fontFamily: 'kidscipher' }}
                  >
                    {new SmallCrossCipher().encode(
                      'a b c d e f g h i j k l m n o p q r s t u v w x y z',
                    )}
                  </div>
                </div>
                <div className={styles.fontExample}>
                  <div className={styles.fontLabel}>
                    {isCzech ? 'Čínština' : 'Chinese Cipher'}
                  </div>
                  <div
                    className={styles.fontDisplay}
                    style={{ fontFamily: 'kidscipher' }}
                  >
                    {new ChineseCipher().encode(
                      'a b c d e f g h i j k l m n o p q r s t u v w x y z',
                    )}
                  </div>
                </div>
                <div className={styles.fontExample}>
                  <div className={styles.fontLabel}>
                    {isCzech ? 'Zlomky' : 'Fraction Cipher'}
                  </div>
                  <div
                    className={styles.fontDisplay}
                    style={{ fontFamily: 'kidscipher', fontSize: '2rem' }}
                  >
                    {new FractionCipher().encode(
                      'a b c d e f g h i j k l m n o p q r s t u v w x y z',
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
