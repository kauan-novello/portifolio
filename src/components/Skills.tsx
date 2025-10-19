import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "HTML/CSS", "Responsive Design", "Reactive Programing", "Jest", "UI/UX", "TDD"]
    },
    {
      title: "Backend",
      skills: ["Python", "FastAPI", "Django Rest", "PostgreSQL", "REST APIs", "DDD", "Clean Architecture", "Unit Testing", "SOLID", "Design Patterns" ]
    },
    {
      title: "Ferramentas",
      skills: ["VS Code", "Git", "Docker", "Linux", "Postman", "Jira", "Figma", "Srum", "Notion"]
    },
    {
      title: "Idiomas",
      skills: ["Português (Nativo)", "Inglês (Intermediário)", "Espanhol (Básico)"]
    },
    {
      title: "Soft Skills",
      skills: ["Trabalho em Equipe", "Comunicação", "Resolução de Problemas", "Colaboração em equipe", "Adaptabilidade", "Organização e gestão do tempo", "Aprendizado contínuo", "Proatividade"]
    },
    {
      title: "Conhecimentos Acadêmicos",
      skills: ["Lógica de Programação", "Fundamentos de Desenvolvimento de Software", "Estruturas de Dados", "Programação Orientada a Objetos", "Banco de Dados", "Requisitos de Software", "Cloud" , "Computação Distribuida", "Segurança", "Hardware e Redes", "Sistemas Operecionais", "Estatística", "Dados", "Machine Learning", "IA", "Gestão de Projetos", "Empreendedorismo", "Direito e LGPD"]
    },
    {
      title: "Livros",
      skills: ["Clean Code", "Clean Architecture", "O Mitico Homem-Mês", "Algoritmos", "Aprenda Domain-Driven Design"]
    },
    {
      title: "Hobbies",
      skills: ["Futebol", "Muay thai", "Instrumentos Musicais", "Jogos Digitais", "Jogos de Tabuleiro", "Séries e Filmes"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Minhas <span className="bg-gradient-primary bg-clip-text text-transparent">Skills</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Tecnologias e ferramentas que domino e utilizo no meu dia a dia
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => (
              <div 
                key={index}
                className="p-8 bg-card/50 backdrop-blur-sm border border-border rounded-xl hover:border-primary/50 transition-all animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-2xl font-semibold mb-6 text-primary">{category.title}</h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge 
                      key={skillIndex}
                      variant="secondary"
                      className="px-4 py-2 text-sm bg-muted hover:bg-primary/20 border border-primary/30 transition-colors cursor-default"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
