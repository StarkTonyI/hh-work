
interface Fooutercolumn {
    title: string,
    links: string[]
}
export default function FooterColumn({ title, links }: Fooutercolumn) {
  return (
    <div>
      <h4 className="text-white font-black mb-6 uppercase text-[10px] tracking-[0.2em] opacity-50">{title}</h4>
      <ul className="space-y-4">
        {links.map(link => (
          <li key={link}>
            <a href="#" className="text-neutral-500 hover:text-indigo-400 text-sm transition-colors">{link}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
