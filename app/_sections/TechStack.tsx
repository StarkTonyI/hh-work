import { Marquee } from "../components/ui/Marqee";

export default function TechStack(){
    
    const TECH_STACK = ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion", "Prisma", "PostgreSQL"];
    const duplicatedTech = [...TECH_STACK, ...TECH_STACK];
    
    return <Marquee items={duplicatedTech} speed={35}/>
}