import { Github, Linkedin, Mail, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 bg-card/30 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                Kauan Novello
              </h3>
              <p className="text-muted-foreground">
                Desenvolvedor Fullstack
              </p>
            </div>

            <div className="flex gap-6">
              <a 
                href="https://github.com/kauan-novello" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-card border border-border rounded-lg hover:border-primary/50 hover:bg-primary/10 transition-all"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a 
                href="https://linkedin.com/in/kauan-novello/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-card border border-border rounded-lg hover:border-primary/50 hover:bg-primary/10 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="mailto:novellokauan@gmail.com"
                className="p-3 bg-card border border-border rounded-lg hover:border-primary/50 hover:bg-primary/10 transition-all"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border text-center text-muted-foreground">
            <p className="flex items-center justify-center gap-2">
              Feito com <Heart className="h-4 w-4 text-primary fill-primary" /> por Kauan Novello
            </p>
            <p className="mt-2 text-sm">
              © {new Date().getFullYear()} Todos os direitos reservados
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;