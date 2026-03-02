import Image from 'next/image';
export default function Hero(){
    return (
    <section className="relative min-h-screen bg-black text-white flex flex-col items-center justify-center overflow-hidden">
    
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(79,70,229,0.1),transparent_50%)]" />

      <div className="relative z-10 flex flex-col items-center pt-5 px-4 text-center max-w-5xl">
       
        <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6">
          <span className="bg-clip-text text-transparent tracking-wider bg-linear-to-r from-pink-500 via-purple-500 to-indigo-400">
            THE BEST WEBSITE EVER
          </span>
          <br />
          <span className="text-white">Scalable.</span>
        </h1>

        <p className="max-w-2xl text-gray-400 text-lg md:text-xl leading-relaxed mb-10">
          Our technology performing fast blockchain <strong className="text-white">(120K TPS)</strong> and it has 
          guaranteed AI-based data security. Proof of Stake consensus algorithm enables unlimited speeds.
        </p>

        {/* Кнопки (CTAs) */}
        <div className="flex flex-col sm:flex-row gap-6 mb-16">
          <div className="group relative p-0.5 rounded-full bg-linear-to-r from-purple-600 via-pink-600 to-purple-600 bg-size-[200%_auto] animate-gradient-flow">
            <button className="px-10 py-4 rounded-full bg-slate-900 text-white font-bold hover:bg-opacity-0 transition-all duration-300">
              Get started
            </button>
          </div>
          
          <div className="group relative p-0.5 rounded-full bg-white/10 hover:bg-white/20 transition-all">
            <button className="px-10 py-4 rounded-full bg-slate-900 text-white font-bold transition-all">
              Read more
            </button>
          </div>
        </div>

        {/* Изображение с приоритетной загрузкой */}
      {/* Контейнер теперь на всю ширину и с фиксированной/адаптивной высотой */}

      </div>
     <div className="relative w-[85%] -mt-26 mx-auto h-62.5 sm:h-87.5 md:h-112.5 lg:h-120">
        <Image 
          src="/mainPageGroup.png"
          alt="Blockchain Dashboard Preview" 
          fill 
          priority 
          sizes="100vw" 
  />
</div>
    </section>
  );
}