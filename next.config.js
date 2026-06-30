/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: false,
	output: "export",
	images: {
		unoptimized: true,
		formats: ["image/avif", "image/webp"],
	},
};

module.exports = nextConfig;
