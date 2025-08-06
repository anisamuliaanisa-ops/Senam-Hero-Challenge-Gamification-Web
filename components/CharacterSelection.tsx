import { useState } from 'react';
import { ArrowLeft, User } from 'lucide-react';

interface CharacterSelectionProps {
  onBack: () => void;
}

interface Character {
  id: string;
  name: string;
  avatar: string;
  description: string;
}

const characters: Character[] = [
  {
    id: 'boy1',
    name: 'Andi',
    avatar: '👦',
    description: 'Suka olahraga basket dan lari'
  },
  {
    id: 'girl1',
    name: 'Sari',
    avatar: '👧',
    description: 'Ahli dalam senam dan yoga'
  },
  {
    id: 'boy2',
    name: 'Budi',
    avatar: '🧒',
    description: 'Kuat dan suka angkat beban'
  },
  {
    id: 'girl2',
    name: 'Maya',
    avatar: '👩‍🦱',
    description: 'Fleksibel dan energik'
  }
];

export default function CharacterSelection({ onBack }: CharacterSelectionProps) {
  const [selectedCharacter, setSelectedCharacter] = useState<string | null>(null);

  const handleCharacterSelect = (characterId: string) => {
    setSelectedCharacter(characterId);
  };

  const handleConfirmSelection = () => {
    if (selectedCharacter) {
      alert(`Karakter ${characters.find(c => c.id === selectedCharacter)?.name} telah dipilih! Game akan segera dimulai.`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 to-blue-600 p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 bg-white bg-opacity-20 text-white px-4 py-2 rounded-lg hover:bg-opacity-30 transition-all"
        >
          <ArrowLeft size={20} />
          Kembali
        </button>
        
        <h1 className="text-4xl font-black text-white drop-shadow-lg">
          PILIH KARAKTER
        </h1>
        
        <div className="w-24"></div> {/* Spacer for centering */}
      </div>

      {/* Character Grid */}
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {characters.map((character) => (
            <div
              key={character.id}
              onClick={() => handleCharacterSelect(character.id)}
              className={`
                bg-white rounded-2xl p-6 cursor-pointer transform transition-all duration-200 hover:scale-105 border-4
                ${selectedCharacter === character.id 
                  ? 'border-green-500 shadow-2xl scale-105' 
                  : 'border-gray-200 hover:border-blue-300 shadow-lg'
                }
              `}
            >
              <div className="text-center">
                <div className="text-8xl mb-4">{character.avatar}</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{character.name}</h3>
                <p className="text-gray-600">{character.description}</p>
                
                {selectedCharacter === character.id && (
                  <div className="mt-4 flex items-center justify-center gap-2 text-green-600">
                    <User size={20} />
                    <span className="font-semibold">Dipilih</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Confirm Button */}
        {selectedCharacter && (
          <div className="text-center">
            <button
              onClick={handleConfirmSelection}
              className="bg-green-500 hover:bg-green-600 text-white font-black text-2xl px-8 py-4 rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-200 border-4 border-green-700 active:scale-95"
            >
              MULAI PETUALANGAN
            </button>
          </div>
        )}
      </div>

      {/* Instructions */}
      <div className="mt-12 text-center">
        <p className="text-white text-lg bg-black bg-opacity-20 rounded-lg px-6 py-3 inline-block">
          Pilih karakter favoritmu untuk memulai tantangan senam!
        </p>
      </div>
    </div>
  );
}