import { Code2, Rocket, Users } from "lucide-react";
import ImagesProfile from "./ImagesProfile";

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Código Limpo",
      description: "Escrevo código limpo, testável e de fácil manutenção seguindo as melhores práticas"
    },
    {
      icon: Rocket,
      title: "Performance",
      description: "Otimizo cada projeto para máxima velocidade e eficiência"
    },
    {
      icon: Users,
      title: "Colaboração",
      description: "Trabalho bem em equipe e me comunico de forma clara e efetiva"
    }
  ];

  return (
    <section id="about" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Sobre <span className="bg-gradient-primary bg-clip-text text-transparent">Mim</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Desenvolvedor apaixonado por criar soluções web modernas e escaláveis
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6 animate-fade-in">
              <p className="text-lg text-foreground/90 leading-relaxed">
                Oi! Eu sou <strong>Kauan Novello</strong>, recifense de 22 anos e apaixonado por tecnologia.
                Comecei minha jornada na área tech aos 15 anos, no curso técnico de Desenvolvimento de Sistemas no Porto Digital,
                e desde então venho explorando tudo o que envolve o universo do software.
              </p>
              <p className="text-lg text-foreground/90 leading-relaxed">
                Atualmente, curso <strong>Ciência da Computação</strong> na CESAR School e estagio em <strong>Engenharia de Software</strong> no CESAR,
                minha principal área de interesse. Durante o estágio, tive a oportunidade de atuar com clientes que vão de startups inovadoras a grandes empresas,
                adquirindo experiência tanto em <strong>front-end</strong> quanto em <strong>back-end</strong>, e aprimorando minha habilidade de transformar ideias em soluções funcionais e escaláveis.
              </p>
              <p className="text-lg text-foreground/90 leading-relaxed">
                Além do desenvolvimento, valorizo bastante a <strong>comunicação</strong>, a <strong>troca de conhecimento</strong> e a <strong>colaboração</strong>.
                Por isso, participo de diversos eventos de tecnologia e já ministrei algumas palestras;  experiências que me ajudaram a crescer profissionalmente e a colaborar melhor em equipe.
                Busco sempre aprender e encontrar as melhores soluções para cada desafio.
              </p>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-primary rounded-2xl p-1">
                <div className="w-full h-full bg-card rounded-2xl flex items-center justify-center">
                  <ImagesProfile />
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="p-6 bg-card/50 backdrop-blur-sm border border-border rounded-xl hover:border-primary/50 transition-all animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <item.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;