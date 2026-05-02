import { ExternalLink } from 'lucide-react';

export default function OurBuilds() {
  const builds = [
    {
      id: 1,
      name: "E30 ACS Silver",
      description: "Proper build with AC Schnitzer parts",
      image: "https://images.unsplash.com/photo-1555353540-64fd1b710956?auto=format&fit=crop&q=80&w=800",
      link: "https://www.instagram.com/kalceria_/"
    },
    {
      id: 2,
      name: "Estilo Captiva Blue",
      description: "Unique JDM style with Captiva Blue finish",
      image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=800",
      link: "https://www.instagram.com/p/DNLPE_ayfP-/?igsh=MXV4NWxtdGpodjVwNw=="
    },
    {
      id: 3,
      name: "Mercedes Benz C300 White",
      description: "Stance build with BBS silver chrome wheels",
      image: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&q=80&w=800",
      link: "https://www.instagram.com/p/DNu98fNZNDb/?igsh=NHIzNTM5ZGs2dGMw"
    },
    {
      id: 4,
      name: "Starlet 2-Door Red",
      description: "Kalcer! Equipped with white TRD wheels",
      image: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?auto=format&fit=crop&q=80&w=800",
      link: "https://www.instagram.com/p/DLUEIlYyrmf/?igsh=MXZ0NmhoaDNic3A2eA=="
    }
  ];

  return (
    <section id="builds" className="container mx-auto px-6">
      <div className="mb-12 text-center">
        <h2 className="text-5xl font-black mb-4">Our Builds</h2>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          We look for modifications that are proper but simple, not too general but count as "WOW". Here are some builds that caught our attention.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {builds.map((build) => (
          <div key={build.id} className="group relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl">
            <img 
              src={build.image} 
              alt={build.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-3xl font-bold text-white mb-2">{build.name}</h3>
              <p className="text-gray-300 mb-6">{build.description}</p>
              
              <a 
                href={build.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-full font-medium transition-colors w-fit border border-white/20"
              >
                Read More on Instagram
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
