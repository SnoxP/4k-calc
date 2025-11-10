import React, { useState, useMemo, useEffect } from 'react';
import { InputField } from './components/InputField';
import { ResultCard } from './components/ResultCard';
import { ArrowIcon, ClockIcon, HourglassIcon } from './components/Icons';
import { InstallPrompt } from './components/InstallPrompt';

interface Results {
  aps: number;
  apm: number;
  aph: number;
}

const App: React.FC = () => {
  const [arrows, setArrows] = useState<string>('');
  const [minutes, setMinutes] = useState<string>('');
  const [seconds, setSeconds] = useState<string>('');
  const [results, setResults] = useState<Results | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const [showInstallModal, setShowInstallModal] = useState<boolean>(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      console.log('beforeinstallprompt event fired');
      setInstallPrompt(e);
      setShowInstallModal(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstallClick = async () => {
    setShowInstallModal(false);
    if (!installPrompt) {
      return;
    }
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      console.log('User accepted the install prompt');
    } else {
      console.log('User dismissed the install prompt');
    }
    setInstallPrompt(null);
  };

  const handleCalculate = () => {
    setError(null);
    setResults(null);

    const numArrows = parseInt(arrows, 10);
    const numMinutes = parseInt(minutes, 10);
    const numSeconds = parseInt(seconds, 10);

    if (isNaN(numArrows) || isNaN(numMinutes) || isNaN(numSeconds) || numArrows <= 0 || numMinutes < 0 || numSeconds < 0) {
      setError('Por favor, preencha todos os campos com números positivos.');
      return;
    }
    
    if (numSeconds >= 60) {
      setError('Os segundos devem ser menores que 60.');
      return;
    }

    const totalSeconds = numMinutes * 60 + numSeconds;

    if (totalSeconds === 0) {
      setError('A duração total não pode ser zero.');
      return;
    }

    const aps = numArrows / totalSeconds;
    const apm = aps * 60;
    const aph = apm * 60;

    setResults({ aps, apm, aph });
  };
  
  const canCalculate = useMemo(() => {
    return arrows.trim() !== '' && minutes.trim() !== '' && seconds.trim() !== '';
  }, [arrows, minutes, seconds]);


  return (
    <>
      {showInstallModal && installPrompt && (
        <InstallPrompt 
          onInstall={handleInstallClick}
          onDismiss={() => setShowInstallModal(false)}
        />
      )}
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white flex flex-col items-center justify-center p-4 font-mono">
        <div className="w-full max-w-2xl bg-black bg-opacity-50 backdrop-blur-md rounded-2xl shadow-2xl shadow-purple-500/20 border border-purple-500/30 p-8 transition-all duration-500">
          
          <header className="relative text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-purple-400 tracking-widest uppercase">Analisador de Ritmo 4K</h1>
            <p className="text-gray-400 mt-2">Calcule a sua média de toques (APS/APM/APH)</p>
          </header>

          <main>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <InputField
                id="arrows"
                label="Total de Setas"
                value={arrows}
                onChange={(e) => setArrows(e.target.value)}
                placeholder="ex: 1200"
              />
              <InputField
                id="minutes"
                label="Minutos"
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
                placeholder="ex: 2"
              />
              <InputField
                id="seconds"
                label="Segundos"
                value={seconds}
                onChange={(e) => setSeconds(e.target.value)}
                placeholder="ex: 30"
              />
            </div>

            <div className="flex justify-center mb-8">
              <button
                onClick={handleCalculate}
                disabled={!canCalculate}
                className="px-8 py-3 bg-purple-600 text-white font-bold rounded-lg shadow-lg shadow-purple-600/50 hover:bg-purple-700 disabled:bg-gray-600 disabled:shadow-none disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-purple-400 focus:ring-opacity-50"
              >
                CALCULAR
              </button>
            </div>
            
            {error && (
              <div className="text-center text-red-400 bg-red-900/50 border border-red-500/50 p-3 rounded-lg mb-8 animate-fade-in">
                {error}
              </div>
            )}

            {results && (
              <section className="animate-fade-in">
                <h2 className="text-2xl text-center font-semibold text-purple-300 mb-6 tracking-wider">RESULTADOS</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <ResultCard 
                    icon={<ArrowIcon />}
                    label="Setas por Segundo"
                    value={results.aps.toFixed(2)}
                    unit="APS"
                  />
                  <ResultCard 
                    icon={<ClockIcon />}
                    label="Setas por Minuto"
                    value={results.apm.toFixed(2)}
                    unit="APM"
                  />
                  <ResultCard 
                    icon={<HourglassIcon />}
                    label="Setas por Hora"
                    value={results.aph.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}
                    unit="APH"
                  />
                </div>
              </section>
            )}

          </main>
        </div>
         <footer className="text-center text-gray-500 mt-8">
          <p>Criado para jogadores de ritmo.</p>
        </footer>
      </div>
    </>
  );
};

export default App;