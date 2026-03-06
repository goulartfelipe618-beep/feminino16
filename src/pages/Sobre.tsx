import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Shield, Clock, Gem, Eye, Award, Heart } from "lucide-react";

const Sobre = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-3">Sobre Nós</p>
            <h1 className="text-4xl md:text-5xl text-foreground max-w-md" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }}>
              Discrição é a forma<br />mais elegante de luxo
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="pb-28">
        <div className="container mx-auto px-6">
          <div className="max-w-xl">
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="quiet-card-elevated p-10 md:p-14">
              <div className="space-y-6">
                <p className="text-muted-foreground leading-[1.9] text-sm font-light">
                  A Maison Transfer nasceu da convicção de que o verdadeiro luxo não precisa ser ostentado. Nosso serviço é construído sobre três pilares: exclusividade, discrição e personalização absoluta.
                </p>
                <p className="text-muted-foreground leading-[1.9] text-sm font-light">
                  Cada viagem é uma experiência sob medida — desde a temperatura do veículo até a rota preferida. Motoristas com formação em protocolo e etiqueta garantem que cada detalhe seja impecável.
                </p>
                <p className="text-muted-foreground leading-[1.9] text-sm font-light">
                  Para executivos, diplomatas e quem valoriza privacidade acima de tudo — oferecemos a tranquilidade de saber que cada trajeto é tratado com o máximo sigilo e profissionalismo.
                </p>
              </div>

              <div className="quiet-line my-10" />

              <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
                {[
                  { icon: Shield, label: "Sigilo" },
                  { icon: Clock, label: "Pontual" },
                  { icon: Gem, label: "Exclusivo" },
                  { icon: Eye, label: "Discreto" },
                  { icon: Heart, label: "Cuidado" },
                  { icon: Award, label: "Excelência" },
                ].map((d) => (
                  <div key={d.label} className="text-center">
                    <d.icon size={18} className="text-accent mx-auto mb-2" strokeWidth={1} />
                    <p className="text-[9px] uppercase tracking-[0.15em] text-muted-foreground">{d.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Sobre;
