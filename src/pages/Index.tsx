import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TransferForm } from "@/components/TransferForm";
import { motion } from "framer-motion";
import { Shield, Clock, Gem, ArrowRight } from "lucide-react";
import quietSedan from "@/assets/quiet-sedan.jpg";
import quietInterior from "@/assets/quiet-interior.jpg";
import quietFleet from "@/assets/quiet-fleet.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={quietSedan} alt="Sedan executivo" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/30" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative container mx-auto px-6"
        >
          <div className="max-w-lg">
            <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-6">Transfer Executivo</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-6 text-foreground" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }}>
              Luxo é não<br />
              precisar<br />
              dizer nada
            </h1>
            <p className="text-muted-foreground leading-relaxed mb-10 max-w-sm text-sm font-light">
              Exclusividade total, discrição absoluta e um atendimento que antecipa cada necessidade.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#cotacao" className="quiet-btn inline-flex items-center gap-3">Reservar <ArrowRight size={12} /></a>
              <a href="#frota" className="quiet-btn-outline inline-block">Conhecer</a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Pillars */}
      <section className="py-28">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-1 max-w-4xl">
            {[
              { icon: Shield, title: "Discrição", desc: "Privacidade absoluta. Motoristas treinados em protocolo e sigilo profissional." },
              { icon: Clock, title: "Pontualidade", desc: "Cada segundo conta. Chegamos antes, para que você nunca precise esperar." },
              { icon: Gem, title: "Exclusividade", desc: "Atendimento sob medida. Cada detalhe pensado para suas preferências pessoais." },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="quiet-card p-10"
              >
                <f.icon size={20} className="text-accent mb-6" strokeWidth={1} />
                <h3 className="text-xl text-foreground mb-3" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}>{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-light">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet */}
      <section id="frota" className="py-28">
        <div className="container mx-auto px-6">
          <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-3">Frota</p>
          <h2 className="text-4xl text-foreground mb-14" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300 }}>
            Silêncio que impressiona
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-1 max-w-5xl">
            {[
              { img: quietSedan, title: "Sedan Executivo", desc: "Elegância discreta para compromissos que exigem excelência." },
              { img: quietInterior, title: "Interior Exclusivo", desc: "Couro premium, climatização perfeita e silêncio absoluto." },
              { img: quietFleet, title: "Frota Dedicada", desc: "Coordenação impecável para eventos e comitivas privadas." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="overflow-hidden"
              >
                <img src={item.img} alt={item.title} className="w-full aspect-[4/3] object-cover" />
                <div className="quiet-card p-6">
                  <h3 className="text-base text-foreground mb-1" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{item.title}</h3>
                  <p className="text-xs text-muted-foreground font-light">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="cotacao" className="py-28">
        <div className="container mx-auto px-6">
          <div className="max-w-xl">
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <TransferForm />
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
