import { Button } from "@/components/ui/button";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Entre em <span className="bg-gradient-primary bg-clip-text text-transparent">Contato</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Estou sempre aberto a novos projetos e oportunidades. Vamos conversar!
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { icon: Mail, title: "Email", value: "novellokauan@gmail.com", link: "mailto:novellokauan@gmail.com" },
              { icon: Phone, title: "Telefone", value: "+55 (81) 98681-0479", link: "tel:+5581986810479" },
              { icon: MapPin, title: "Localização", value: "Pernambuco, Brasil", link: "#" }
            ].map((item, index) => (
              <a
                key={index}
                href={item.link}
                className="p-6 bg-card/50 backdrop-blur-sm border border-border rounded-xl hover:border-primary/50 transition-all text-center group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <item.icon className="w-8 h-8 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.value}</p>
              </a>
            ))}
          </div>

          <div className="text-center">
            <Button 
              size="lg"
              className="bg-gradient-primary hover:opacity-90 transition-opacity animate-glow"
              asChild
            >
              <a href="https://wa.me/5581986810479?text=Ol%C3%A1%20Kauan%2C%20tudo%20bem%3F">
                <MessageCircle className="mr-2 h-5 w-5"/>
                Whatsapp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;