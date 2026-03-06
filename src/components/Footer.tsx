import { Link } from "react-router-dom";

export const Footer = () => (
  <footer className="py-20">
    <div className="container mx-auto px-6">
      <div className="quiet-line mb-16" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <p className="text-foreground text-lg tracking-[0.2em] uppercase mb-2" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>
            Maison
          </p>
          <p className="text-xs text-muted-foreground tracking-wide leading-relaxed">
            Exclusividade, discrição<br />e atendimento personalizado.
          </p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-5">Navegação</p>
          <div className="flex flex-col gap-3">
            {[
              { to: "/", label: "Início" },
              { to: "/grupos", label: "Frota" },
              { to: "/sobre", label: "Sobre" },
              { to: "/contato", label: "Contato" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="text-xs text-muted-foreground hover:text-foreground transition-colors tracking-wide">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-5">Contato</p>
          <div className="flex flex-col gap-3 text-xs text-muted-foreground tracking-wide">
            <span>concierge@maisontransfer.com.br</span>
            <span>+55 11 99999-9999</span>
          </div>
        </div>
      </div>

      <div className="quiet-line mt-16 mb-8" />
      <p className="text-[10px] text-muted-foreground tracking-widest uppercase">
        © {new Date().getFullYear()} Maison Transfer
      </p>
    </div>
  </footer>
);
