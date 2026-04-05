/** @type {import('next').NextConfig} */
const nextConfig = {
  // Transpile Three.js and R3F packages for Next.js compatibility
  transpilePackages: ['three', '@react-three/fiber', '@react-three/drei', '@react-three/postprocessing'],
};

module.exports = nextConfig;
