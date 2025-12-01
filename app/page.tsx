import NotionData from "@/components/NotionData";
import PasswordProtection from "@/components/PasswordProtection";
import RulesModal from "@/components/RulesModal";

export default function Home() {
  return (
    <PasswordProtection>
      <div className="flex min-h-screen items-center justify-center bg-white font-sans">
        <main className="flex min-h-screen w-full max-w-6xl flex-col items-center py-12 px-6 sm:px-16">
          <RulesModal />
          <div className="flex w-full flex-col gap-8">
            <div className="flex flex-col items-center gap-4 text-center">
              {/* Header with Miami theme */}
              <div className="relative w-full overflow-hidden rounded-lg border-4 border-black bg-gradient-to-br from-blue-400 via-pink-400 to-orange-400 p-4 shadow-2xl">
                {/* Miami beach pattern overlay */}
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: 'repeating-linear-gradient(45deg, #06b6d4, #06b6d4 10px, #ec4899 10px, #ec4899 20px, #f97316 20px, #f97316 30px)'
                }}></div>
                
                <div className="relative z-10">
                  {/* Miami emojis and pom-poms */}
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <span className="text-2xl">🏖️</span>
                    <span className="text-3xl animate-bounce">🎉</span>
                    <span className="text-2xl">🌴</span>
                    <span className="text-3xl animate-bounce" style={{ filter: 'drop-shadow(2px 2px 0px #000)' }}>🎊</span>
                    <span className="text-2xl">☀️</span>
                  </div>
                  
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <span className="text-2xl">🎊</span>
                    <h2 className="text-xl font-black text-white uppercase tracking-wider sm:text-2xl" style={{
                      textShadow: '2px 2px 0px #000000, 4px 4px 0px rgba(0,0,0,0.3)'
                    }}>
                      MIAMI
                    </h2>
                    <span className="text-2xl">🎊</span>
                  </div>
                  
                  <h1 className="text-3xl font-black leading-tight tracking-tighter text-white sm:text-4xl md:text-5xl" style={{
                    textShadow: '3px 3px 0px #000000, 6px 6px 0px rgba(0,0,0,0.5)',
                    letterSpacing: '-0.02em'
                  }}>
                    BACHELOR PARTY
                  </h1>
                  
                  <div className="mt-2 flex items-center justify-center gap-2">
                    <span className="text-lg font-black text-white sm:text-xl" style={{
                      textShadow: '2px 2px 0px #000000'
                    }}>JON</span>
                    <span className="text-base text-white font-bold sm:text-lg">&</span>
                    <span className="text-lg font-black text-white sm:text-xl" style={{
                      textShadow: '2px 2px 0px #000000'
                    }}>LUIS</span>
                  </div>
                  
                  <div className="mt-2 flex items-center justify-center gap-3">
                    <div className="h-1 flex-1 bg-white border-2 border-black"></div>
                    <span className="text-xl font-black text-white sm:text-2xl" style={{
                      textShadow: '2px 2px 0px #000000'
                    }}>CHALLENGES</span>
                    <div className="h-1 flex-1 bg-white border-2 border-black"></div>
                  </div>
                  
                  {/* Pom-poms at bottom */}
                  <div className="flex items-center justify-center gap-3 mt-2">
                    <span className="text-2xl animate-bounce" style={{ 
                      animationDelay: '0s',
                      filter: 'drop-shadow(2px 2px 0px #000)'
                    }}>🎊</span>
                    <span className="text-2xl animate-bounce" style={{ 
                      animationDelay: '0.2s',
                      filter: 'drop-shadow(2px 2px 0px #000)'
                    }}>🎊</span>
                    <span className="text-2xl animate-bounce" style={{ 
                      animationDelay: '0.4s',
                      filter: 'drop-shadow(2px 2px 0px #000)'
                    }}>🎊</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full">
              <NotionData />
            </div>
          </div>
        </main>
      </div>
    </PasswordProtection>
  );
}
