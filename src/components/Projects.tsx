import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Instagram } from "lucide-react";

type Project = {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
  link?: string;
  instagram?: string;
};

const Projects = () => {
  const projects: Project[] = [
    {
      title: "CESAR - PMIS / SUAPE",
      description: "Desenvolvimento e manutenção do PMIS, plataforma de gestão portuária validada no Porto de Suape. Atuei no front-end e no back-end, otimizando queries e componentes, corrigindo bugs e automatizando processos operacionais, desde o tráfego marítimo até faturamento e documentação, garantindo eficiência, conformidade com orgãos reguladores como ANTAQ/Receita e redução de retrabalho.",
      tech: ["React", "Python", "Django REST", "PostgreSQL", "Docker", "DDD"],
      link: "https://materiais.cesar.org.br/inova-portos",
      demo: "https://pmis.suape.pe.gov.br/"
    },
    {
      title: "CESAR - Atabaque / Rumpi",
      description: "Atuei majoritariamente no back-end do Rumpi, criando rotas completas na API, implementando rotinas de ETL e funcionalidades para gestão de royalties, splits e relatórios de desempenho, garantindo escalabilidade e integridade dos dados.",
      tech: ["Next.js", "Shadcn", "Python", "FastAPI", "ETL", "PostgreSQL", "Docker", "DDD"],
      demo: "https://rumpi.me/",
      link: "https://bolsadediscos.com.br/atabaque-lanca-plataforma-inedita-no-brasil-voltada-para-artistas-independentes/",
      instagram: "https://www.instagram.com/rumpi.music/"
    },
    {
      title: "CESAR - Banco do Nordeste",
      description: "Atuei majoritariamente no front-end na Criação de componentes e telas, sempre mantendo os padrões de design e acessibilidade estabelecidos pelo time.",
      tech: ["React", "MUI", "Tailwind", "TypeScript", "C#", ".NET"]
    },
    {
      title: "Projeto Pessoal - Portfolio",
      description: "Desenvolvimento deste portfolio pessoal utilizando React, Tailwind CSS e Vite, com foco em design responsivo, animações suaves e otimização de desempenho.",
      tech: ["React", "Tailwind CSS", "Vite", "TypeScript"],
      github: "#",
      demo: "#"
    },
    {
      title: "Projeto Pessoal - API CRUD com Django REST",
      description: "Criação de uma API RESTful para operações CRUD utilizando Django REST Framework, com autenticação JWT e documentação automática com Swagger.",
      tech: ["Python", "Django REST Framework", "PostgreSQL", "Docker"],
      github: "#"
    },
    {
      title: "Projeto Pessoal - API com FastAPI",
      description: "Desenvolvimento de uma API rápida e eficiente utilizando FastAPI, com integração a um banco de dados PostgreSQL e deploy em contêiner Docker.",
      tech: ["Python", "FastAPI", "PostgreSQL", "Docker"],
      github: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Meus <span className="bg-gradient-primary bg-clip-text text-transparent">Projetos</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Alguns dos projetos trabalhei ou desenvolvi recentemente
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="px-3 py-1 text-sm bg-muted rounded-full border border-primary/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {(project.github || project.demo || project.link || project.instagram) && (
                    <div className="flex gap-4 pt-4">
                      {project.github && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-primary/50 hover:bg-primary/10"
                          asChild
                        >
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="mr-2 h-4 w-4" />
                            Código
                          </a>
                        </Button>
                      )}

                      {project.demo && (
                        <Button
                          size="sm"
                          className="bg-primary hover:bg-primary/90"
                          asChild
                        >
                          <a href={project.demo} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-2 h-4 w-4" />
                            Demo
                          </a>
                        </Button>
                      )}

                      {project.link && (
                        <Button
                          size="sm"
                          className="bg-primary hover:bg-primary/90"
                          asChild
                        >
                          <a href={project.link} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-2 h-4 w-4" />
                            Link
                          </a>
                        </Button>
                      )}

                      {project.instagram && (
                        <Button
                          size="sm"
                          className="bg-primary hover:bg-primary/90"
                          asChild
                        >
                          <a href={project.instagram} target="_blank" rel="noopener noreferrer">
                            <Instagram className="mr-2 h-4 w-4" />
                            Instagram
                          </a>
                        </Button>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;