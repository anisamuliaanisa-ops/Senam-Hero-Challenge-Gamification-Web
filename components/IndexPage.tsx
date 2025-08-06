import exampleImage from 'figma:asset/139c6e9559aed7e0b12f8bb62975bffc78f3e171.png';

interface IndexPageProps {
  onStart: () => void;
}

export default function IndexPage({ onStart }: IndexPageProps) {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background using the provided image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${exampleImage})`
        }}
      />
      
      {/* Content overlay */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-6xl md:text-8xl font-black mb-4 text-orange-500 drop-shadow-lg tracking-wider">
            SENAM HERO
          </h1>
          <h2 className="text-5xl md:text-7xl font-black text-white drop-shadow-lg tracking-wider">
            CHALLENGE
          </h2>
        </div>

        {/* Start Button */}
        <button
          onClick={onStart}
          className="bg-green-500 hover:bg-green-600 text-white font-black text-3xl px-12 py-4 rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-200 border-4 border-green-700 active:scale-95"
        >
          MULAI
        </button>
      </div>
    </div>
  );
}