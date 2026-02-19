import { menuData } from './data/menu';
import Section from './components/Section';

function App() {
  return (
    /* CAMBIO 1: Redujimos pt-[30vh] a pt-[15vh] para subir el título */
    <div className="min-h-screen w-full flex flex-col items-center pt-[15vh] pb-20 px-4">

      {/* Header: Quitamos 'opacity-0' para que se vea siempre */}
      <header className="mb-14 animate-fade-up flex flex-col items-center relative">
        <div className="relative inline-block">
          {/* Chispitas decorativas alrededor del título */}
          <span className="absolute -top-6 -left-8 text-2xl animate-float delay-75">✨</span>
          <span className="absolute -bottom-4 -right-8 text-2xl animate-float">🍩</span>
          <span className="absolute top-0 -right-10 text-xl animate-float delay-150">⭐</span>

          {/* El Título con efecto Sticker */}
          <h1 className="font-sweet text-8xl md:text-9xl text-black drop-shadow-[0_8px_0_rgba(250,218,221,1)] 
                   filter hover:scale-105 transition-transform cursor-default select-none
                   webkit-text-stroke-1">
            Dulce Antojo
          </h1>

          {/* Subtítulo o línea de detalle */}
          <div className="flex justify-center -mt-2">
            <div className="h-2 w-32 bg-menuPink rounded-full opacity-60"></div>
          </div>
        </div>

        <h4 className="font-sweet text-pink-400 text-3xl md:text-4xl mt-6 tracking-[0.2em] uppercase drop-shadow-sm">
          Postres & Dulces
        </h4>
      </header>

      <main className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

        {/* Dulces: Quitamos 'opacity-0' */}
        <div className="animate-fade-up delay-1">
          <Section title="DULCES" borderColor="border-menuPink" textColor="text-pink-400">
            <div className="space-y-2">
              {menuData.dulces.map((d, i) => (
                <div key={i} className="flex justify-between items-center text-lg border-b border-pink-100 border-dashed pb-1 text-gray-700">
                  <span className="font-semibold">• {d.n}</span>
                  <span className="font-extrabold text-gray-900">{d.p}</span>
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* Saborines: Quitamos 'opacity-0' */}
        <div className="animate-fade-up delay-2">
          <Section title="SABORINES" borderColor="border-menuOrange" textColor="text-orange-400">
            <div className="flex justify-between items-center h-full">
              <ul className="text-base md:text-lg space-y-1 font-bold text-gray-700">
                {menuData.saborines.map((s, i) => <li key={i}>• {s}</li>)}
              </ul>
              <div className="text-6xl font-black text-orange-400 pl-4">20$</div>
            </div>
          </Section>
        </div>

        {/* Gomitas: Quitamos 'opacity-0' */}
        <div className="animate-fade-up delay-3">
          <Section title="GOMITAS" borderColor="border-menuGreen" textColor="text-green-500">
            <div className="flex justify-between items-center h-full">
              <div className="text-lg space-y-3 font-bold text-gray-700">
                {menuData.gomitas.map((g, i) => <p key={i}>• {g}</p>)}
              </div>
              <div className="text-5xl font-black text-green-500 pl-4">20$</div>
            </div>
          </Section>
        </div>

        {/* Datos: Quitamos 'opacity-0' */}
        <div className="animate-fade-up delay-4">
          <Section title="DATOS" borderColor="border-menuPurple" textColor="text-purple-400">
            <div className="text-center py-6 flex flex-col items-center justify-center h-full">
              <p className="text-xl text-gray-600 mb-2 font-medium">WhatsApp:</p>
              <span className="font-black text-gray-800 text-3xl mb-6">{menuData.whatsapp}</span>
              <a
                href={`https://wa.me/${menuData.whatsapp}`}
                target="_blank"
                className="bg-[#25D366] text-white px-10 py-4 rounded-full font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-xl"
              >
                ¡Pedir Ahora!
              </a>
            </div>
          </Section>
        </div>

      </main>
    </div>
  );
}

export default App;