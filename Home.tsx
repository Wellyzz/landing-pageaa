import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Embers from "@/components/Embers";
import { motion } from "framer-motion";
import { ArrowRight, Flame, Hourglass, Sword, Skull, ShieldAlert, XCircle, CheckCircle2 } from "lucide-react";
import BookMockup from "@/components/BookMockup";

export default function Home() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-mono">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden border-b border-border/30">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-bg.jpg" 
            alt="Dark Souls Landscape" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background"></div>
          <Embers />
        </div>

        <div className="container relative z-20 pt-12 pb-12 md:pt-32 md:pb-20 px-4 md:px-8 overflow-hidden">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="space-y-8 text-center md:text-left"
            >
              <motion.div variants={fadeIn} className="inline-block border border-primary/30 bg-primary/5 px-2 py-1 text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] text-primary max-w-full overflow-hidden text-ellipsis whitespace-nowrap">
                Diagnóstico • Cumplicidade • Ruptura
              </motion.div>
              
              <motion.h1 variants={fadeIn} className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight text-white drop-shadow-lg break-words max-w-full">
                Disciplina é o que separa os que <span className="text-primary text-glow">caem</span>... dos que <span className="text-white">continuam</span>.
              </motion.h1>
              
              <motion.p variants={fadeIn} className="text-base md:text-xl text-muted-foreground max-w-xl mx-auto md:mx-0 leading-relaxed">
                Um guia para quem está cansado de promessas vazias e quer construir constância, caráter e resultados reais.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-black font-bold uppercase tracking-wider px-4 py-6 text-sm sm:text-lg rounded-none border border-primary/50 shadow-[0_0_15px_rgba(255,69,0,0.3)] transition-all hover:shadow-[0_0_25px_rgba(255,69,0,0.5)] whitespace-normal h-auto leading-tight">
                  Quero iniciar minha jornada
                </Button>
              </motion.div>
              
              <motion.p variants={fadeIn} className="text-xs text-muted-foreground uppercase tracking-widest opacity-70">
                Não é motivação. É código.
              </motion.p>
            </motion.div>

            {/* Book Mockup */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative flex justify-center"
            >
              <div className="relative group mx-auto flex justify-center items-center">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-700 w-full h-full"></div>
                <div className="relative z-10 transform transition-transform duration-700 group-hover:scale-105">
                  <BookMockup />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. A DOR DO VISITANTE */}
      <section className="py-24 bg-background relative">
        <div className="container max-w-4xl mx-auto text-center space-y-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-8"
          >
            <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-display text-white/90">
              O Ciclo da <span className="text-muted-foreground line-through decoration-primary/50">Derrota</span>
            </motion.h2>
            
            <div className="grid gap-8 md:grid-cols-3">
              {[
                { text: "Você começa empolgado... e abandona.", icon: XCircle },
                { text: "Você sabe o que precisa fazer, mas não faz.", icon: ShieldAlert },
                { text: "Você se sente atrasado, travado, distante.", icon: Hourglass }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  variants={fadeIn}
                  className="p-6 border border-white/5 bg-white/5 hover:border-primary/30 transition-colors duration-300"
                >
                  <item.icon className="w-8 h-8 text-primary/70 mx-auto mb-4" />
                  <p className="text-lg text-muted-foreground font-medium">"{item.text}"</p>
                </motion.div>
              ))}
            </div>
            
            <motion.p variants={fadeIn} className="text-xl text-white/80 max-w-2xl mx-auto pt-8 border-t border-white/10">
              Isso não é azar. É falta de método. É a mediocridade moderna te abraçando.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* 3. A PROMESSA REAL */}
      <section className="py-24 bg-secondary/30 border-y border-white/5">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative h-full min-h-[400px] border border-white/10 bg-black/40 p-8 flex items-center justify-center">
              <div className="absolute inset-0 bg-[url('/images/icon-discipline.jpg')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-4 text-white/90">
                  <CheckCircle2 className="text-primary w-6 h-6" />
                  <span className="text-lg">Um método simples, porém exigente</span>
                </div>
                <div className="flex items-center gap-4 text-white/90">
                  <CheckCircle2 className="text-primary w-6 h-6" />
                  <span className="text-lg">Um sistema de disciplina diária</span>
                </div>
                <div className="flex items-center gap-4 text-white/90">
                  <CheckCircle2 className="text-primary w-6 h-6" />
                  <span className="text-lg">Um caminho para sair do zero</span>
                </div>
              </div>
            </div>
            
            <div className="order-1 md:order-2 space-y-8">
              <h2 className="text-4xl md:text-5xl font-display text-white">
                Isso não é um <span className="text-primary">atalho</span>.
              </h2>
              <div className="space-y-4 text-muted-foreground text-lg">
                <p>
                  Não prometo dinheiro fácil. Não prometo transformação instantânea. Não vendo milagres.
                </p>
                <p>
                  O que ofereço é um sistema. Clareza. Execução brutal.
                </p>
                <p className="text-white border-l-2 border-primary pl-4 italic">
                  "A mediocridade é confortável. A excelência é solitária."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. O QUE VOCÊ VAI RECEBER */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display mb-4">O Arsenal</h2>
            <p className="text-muted-foreground">Ferramentas para a guerra contra si mesmo.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "O Manual", desc: "O eBook principal: diagnóstico, cumplicidade e ruptura.", icon: "/images/book-mockup.jpg" },
              { title: "Método de Organização", desc: "Estruturas conceituais e exemplos práticos explicados dentro do próprio livro.", icon: "/images/icon-routine.jpg" },
              { title: "Código Pessoal", desc: "Exercícios guiados para definir regras inegociáveis e parar de quebrar promessas.", icon: "/images/icon-discipline.jpg" },
              { title: "Mentalidade", desc: "Como pensar a longo prazo em um mundo imediatista.", icon: "/images/icon-mindset.jpg" },
              { title: "Clareza", desc: "Definição exata do seu próximo passo através de frameworks mentais.", icon: "/images/icon-discipline.jpg" }, // Reusing icon for visual consistency
              { title: "Mentalidade de Longo Prazo", desc: "Capítulos focados em romper ciclos de desistência e instabilidade.", icon: "/images/icon-mindset.jpg" } // Reusing icon
            ].map((item, i) => (
              <Card key={i} className="bg-card border-white/5 hover:border-primary/50 transition-all duration-300 group overflow-hidden rounded-none">
                <CardContent className="p-0 relative h-full">
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent z-10"></div>
                  <img src={item.icon} alt={item.title} className="w-full h-48 object-cover opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 p-6 z-20 w-full">
                    <h3 className="text-xl font-display text-white mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PARA QUEM É / NÃO É */}
      <section className="py-24 bg-secondary/20">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8 p-8 border-l border-primary/20 bg-gradient-to-r from-primary/5 to-transparent">
              <h3 className="text-2xl font-display text-white flex items-center gap-3">
                <Sword className="text-primary" /> É para quem:
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-muted-foreground">
                  <span className="text-primary mt-1">▹</span> Quer sair do zero absoluto.
                </li>
                <li className="flex items-start gap-3 text-muted-foreground">
                  <span className="text-primary mt-1">▹</span> Está cansado de tentar e parar no meio do caminho.
                </li>
                <li className="flex items-start gap-3 text-muted-foreground">
                  <span className="text-primary mt-1">▹</span> Quer construir algo sério e duradouro.
                </li>
              </ul>
            </div>

            <div className="space-y-8 p-8 border-l border-white/10 bg-gradient-to-r from-white/5 to-transparent opacity-70">
              <h3 className="text-2xl font-display text-white/70 flex items-center gap-3">
                <XCircle className="text-white/50" /> Não é para quem:
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-muted-foreground">
                  <span className="text-white/30 mt-1">▹</span> Procura dinheiro fácil ou esquemas rápidos.
                </li>
                <li className="flex items-start gap-3 text-muted-foreground">
                  <span className="text-white/30 mt-1">▹</span> Quer motivação vazia e tapinha nas costas.
                </li>
                <li className="flex items-start gap-3 text-muted-foreground">
                  <span className="text-white/30 mt-1">▹</span> Não está disposto a agir e sofrer o processo.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. AUTOR */}
      <section className="py-24 bg-background text-center">
        <div className="container max-w-2xl">
          <div className="w-24 h-24 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-8 border border-white/10">
            <Skull className="w-10 h-10 text-white/50" />
          </div>
          <blockquote className="text-2xl md:text-3xl font-display text-white/90 leading-relaxed mb-8">
            "Este material não foi criado para agradar massas. Foi criado para quem decidiu não quebrar o código."
          </blockquote>
          <p className="text-primary uppercase tracking-widest text-sm font-bold">— Satoshi (Mensageiro)</p>
        </div>
      </section>

      {/* 7. CTA FINAL */}
      <section className="relative py-32 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-background to-background z-10"></div>
          <img src="/images/hero-bg.jpg" alt="Background" className="w-full h-full object-cover opacity-20 blur-sm" />
          <Embers />
        </div>
        
        <div className="container relative z-20 text-center space-y-10">
          <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-4 animate-pulse">
            <Flame className="w-8 h-8 text-primary" />
          </div>
          
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white max-w-4xl mx-auto">
            A jornada começa quando você decide <span className="text-primary">não desistir</span>.
          </h2>
          
          <div className="flex flex-col items-center gap-6">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-black font-bold uppercase tracking-wider px-12 py-8 text-xl rounded-none border border-primary/50 shadow-[0_0_30px_rgba(255,69,0,0.4)] hover:shadow-[0_0_50px_rgba(255,69,0,0.6)] transition-all transform hover:-translate-y-1">
              Acessar Agora
            </Button>
            <p className="text-sm text-muted-foreground uppercase tracking-[0.3em]">
              Um passo. Um dia. Uma escolha.
            </p>
          </div>
        </div>
      </section>
      
      <footer className="py-8 border-t border-white/5 text-center text-xs text-muted-foreground/50 uppercase tracking-widest">
        <p>&copy; 2025 Manual da Mediocridade Moderna. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
