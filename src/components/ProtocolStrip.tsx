import { Cpu, FileCode2, HardDrive, Radio, Server, Waypoints } from "lucide-react";

export const TECH_PROTOCOLS = [
  {
    code: "H265",
    label: "Codec HEVC",
    desc: "Compressão avançada que entrega 4K 60fps consumindo até 50% menos internet.",
    icon: Cpu,
  },
  {
    code: "M3U",
    label: "Lista Universal",
    desc: "Formato padrão compatível com Smart TVs, TV Box, Fire Stick e celulares.",
    icon: FileCode2,
  },
  {
    code: "MAG",
    label: "Portal Set-Top",
    desc: "Integração direta via endereço MAC para receptores dedicados e Stalker.",
    icon: HardDrive,
  },
  {
    code: "HLS",
    label: "Bitrate Adaptativo",
    desc: "Segmentação inteligente que ajusta a qualidade sem travar no Wi-Fi.",
    icon: Waypoints,
  },
  {
    code: "MPEGTS",
    label: "Baixa Latência",
    desc: "Fluxo contínuo ideal para jogos de futebol ao vivo com delay mínimo.",
    icon: Server,
  },
  {
    code: "RTMP",
    label: "Sincronia Real",
    desc: "Transporte de alta precisão para áudio e vídeo perfeitamente sincronizados.",
    icon: Radio,
  },
];

export function ProtocolStrip() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {TECH_PROTOCOLS.map(({ code, label, desc, icon: Icon }) => (
        <article
          key={code}
          className="hud-panel flex items-start gap-4 rounded-xl p-5 transition-all hover:border-primary/60"
        >
          <div className="grid size-11 shrink-0 place-items-center rounded-lg border border-[rgba(6,182,212,0.3)] bg-[#050914] text-primary">
            <Icon className="size-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="rounded bg-primary/15 px-2 py-0.5 font-mono text-xs font-bold text-primary border border-primary/30">
                {code}
              </span>
              <h3 className="font-display text-sm font-bold text-foreground">{label}</h3>
            </div>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{desc}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
