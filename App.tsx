import { useState } from 'react';
import IndexPage from './components/IndexPage';
import CharacterSelection from './components/CharacterSelection';

type Screen = 'index' | 'character-selection';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('index');

  const handleStart = () => {
    setCurrentScreen('character-selection');
  };

  const handleBackToIndex = () => {
    setCurrentScreen('index');
  };

  return (
    <div className="min-h-screen">
      {currentScreen === 'index' && <IndexPage onStart={handleStart} />}
      {currentScreen === 'character-selection' && <CharacterSelection onBack={handleBackToIndex} />}
    </div>
  );
}