import { Link } from 'react-router';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center gap-8 py-16 text-center">
      <h1 className="text-4xl font-bold tracking-tight">
        Visualize Your Perfect Colour
      </h1>
      <p className="max-w-lg text-lg text-gray-600">
        Upload a photo of your room and see how Hempel colours look on your
        walls — powered by AI segmentation.
      </p>
      <Link
        to="/visualizer"
        className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700"
      >
        Get Started
      </Link>
    </div>
  );
}
