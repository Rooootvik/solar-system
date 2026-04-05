import './globals.css';

export const metadata = {
  title: 'Solar System 3D — Interactive Simulation',
  description:
    'A real-time interactive 3D simulation of the solar system built with Next.js, React Three Fiber, and custom GLSL shaders.',
  keywords: ['solar system', '3d', 'webgl', 'three.js', 'space', 'planets'],
  openGraph: {
    title: 'Solar System 3D',
    description: 'Explore the solar system in real time.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
