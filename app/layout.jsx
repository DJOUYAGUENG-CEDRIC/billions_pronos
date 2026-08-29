import './globals.css';

export const metadata = {
  title: 'Billions Pronos — Apple of Fortune',
  description: 'Assistant Apple of Fortune — Code promo BILLIONS / BONA7',
  icons: { icon: '/apple.png' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
