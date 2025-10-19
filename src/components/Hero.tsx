import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-hero">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
          <div className="inline-block mb-4 px-4 py-2 bg-card/50 backdrop-blur-sm border border-primary/20 rounded-full">
            <p className="text-sm text-muted-foreground">👋 Bem-vindo ao meu portfólio</p>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Desenvolvedor Full Stack
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Criando experiências digitais incríveis com código limpo e design moderno
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground group"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Ver Projetos
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-primary/50 hover:bg-primary/10"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Entre em Contato
            </Button>
          </div>

          <div className="flex justify-center gap-6">
            <a 
              href="https://github.com/kauan-novello" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-card/50 backdrop-blur-sm border border-border rounded-lg hover:border-primary/50 hover:bg-primary/10 transition-all"
            >
              <Github className="h-6 w-6" />
            </a>
            <a 
              href="https://linkedin.com/in/kauan-novello" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-card/50 backdrop-blur-sm border border-border rounded-lg hover:border-primary/50 hover:bg-primary/10 transition-all"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a 
              href="mailto:novellokauan@gmail.com"
              className="p-3 bg-card/50 backdrop-blur-sm border border-border rounded-lg hover:border-primary/50 hover:bg-primary/10 transition-all"
            >
              <Mail className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;