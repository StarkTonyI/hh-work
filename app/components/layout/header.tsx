import Image from "next/image";
import Twitter from '../../../public/heroPng/twitter.png'
import GitHub from '../../../public/heroPng/github.png'
import Reddit from '../../../public/heroPng/reddit.png'
import Discord from '../../../public/heroPng/discord.png'
export default function Header(){
       return <nav className="relative z-10 flex bg-black items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="text-2xl tracking-tighter">SITE NAME</div>
        
        <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-400">
          {['Smart Contracts', 'Services', 'Solutions', 'Roadmap', 'Whitepaper'].map((item) => (
            <a key={item} href="#" className="hover:text-white transition-colors">{item}</a>
          ))}
        </div>

        <div className="flex items-center space-x-8">
          <Image src={GitHub} alt="GitHub"/>
          <Image src={Discord} alt="Discord"/>
          <Image src={Reddit} alt="Reddit"/>
          <Image src={Twitter} alt="Twitter"/>
        </div>
      </nav>
}