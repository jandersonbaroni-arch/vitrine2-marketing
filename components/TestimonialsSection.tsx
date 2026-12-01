const differentials = [
  { emoji: '🛡️', title: 'Sem contrato de fidelidade', desc: 'Contratos mensais. Você fica porque está satisfeito.' },
  { emoji: '⚡', title: 'Campanha no ar rápido', desc: 'Google Ads ativo em até 7 dias úteis.' },
  { emoji: '👁️', title: 'Visibilidade total', desc: 'Acesso completo às suas contas. Nada escondido.' },
  { emoji: '🤝', title: 'Atendimento próximo', desc: 'Você fala direto com o estrategista, não com um atendente.' },
]

export default function TestimonialsSection() {
  return (
    <section id="diferenciais" className="py-20 lg:py-28 bg-[#111827]" aria-labelledby="diferenciais-heading">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="text-center mb-16">
          <h2 id="diferenciais-heading" className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 font-syne" style={{ letterSpacing: '-0.02em' }}>
            Por que trabalhar com a{' '}
            <span className="text-[#F97316]">Vitrine 2</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentials.map((d) => (
            <div key={d.title} className="bg-[#0C0E14] border border-white/10 rounded-xl p-6 text-center hover:border-white/20 transition-all duration-300">
              <span className="text-3xl mb-3 block" aria-hidden="true">{d.emoji}</span>
              <h3 className="text-white font-semibold text-sm mb-2 font-syne">{d.title}</h3>
              <p className="text-[#9CA3AF] text-xs">{d.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
