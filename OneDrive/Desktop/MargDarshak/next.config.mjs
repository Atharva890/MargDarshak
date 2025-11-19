/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
              protocol: "https",
              hostname: "randomuser.me",
            },
        ],
    },
};

export default nextConfig;
// module.exports = nextConfig;
