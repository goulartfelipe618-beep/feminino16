import { useState } from "react";
import { toast } from "@/hooks/use-toast";

export const GroupForm = () => {
  const [step, setStep] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Solicitação registrada", description: "Nosso concierge entrará em contato." });
    setStep(1);
  };

  const labelClass = "text-[10px] text-muted-foreground mb-1 block uppercase tracking-[0.15em]";

  return (
    <div className="quiet-card-elevated p-8 md:p-12">
      <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-1">Frota</p>
      <h3 className="text-2xl text-foreground mb-8" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}>
        Solicitar Frota
      </h3>

      <form onSubmit={handleSubmit} className="space-y-5">
        {step === 1 ? (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div><label className={labelClass}>Veículo</label>
                <select className="quiet-input">
                  <option value="">Selecione</option>
                  <option value="sedan">Sedan Executivo</option>
                  <option value="suv">SUV Blindado</option>
                  <option value="van">Van Presidencial</option>
                  <option value="micro">Micro-ônibus</option>
                </select>
              </div>
              <div><label className={labelClass}>Passageiros</label><input type="number" min={1} placeholder="Nº" required className="quiet-input" /></div>
            </div>
            <div><label className={labelClass}>Embarque</label><input placeholder="Endereço" required className="quiet-input" /></div>
            <div><label className={labelClass}>Destino</label><input placeholder="Endereço" required className="quiet-input" /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className={labelClass}>Data/Hora Ida</label><input type="datetime-local" required className="quiet-input" /></div>
              <div><label className={labelClass}>Data/Hora Retorno</label><input type="datetime-local" className="quiet-input" /></div>
            </div>
            <div><label className={labelClass}>Detalhes</label><textarea placeholder="Necessidades especiais, preferências..." rows={3} className="quiet-input resize-none" /></div>
            <div className="pt-2"><button type="button" onClick={() => setStep(2)} className="quiet-btn w-full">Continuar</button></div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div><label className={labelClass}>Nome</label><input placeholder="Nome" required className="quiet-input" /></div>
              <div><label className={labelClass}>E-mail</label><input type="email" placeholder="email" required className="quiet-input" /></div>
              <div><label className={labelClass}>WhatsApp</label><input placeholder="(00) 00000-0000" required className="quiet-input" /></div>
              <div><label className={labelClass}>Empresa</label><input placeholder="Opcional" className="quiet-input" /></div>
            </div>
            <div className="pt-2 flex gap-3">
              <button type="button" onClick={() => setStep(1)} className="quiet-btn-outline flex-1">Voltar</button>
              <button type="submit" className="quiet-btn flex-1">Solicitar</button>
            </div>
          </>
        )}
      </form>
    </div>
  );
};
