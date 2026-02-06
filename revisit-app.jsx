import { useState, useEffect } from "react";

const SLIDES = [
  "Capa",
  "O Problema",
  "A Solução",
  "Como Funciona",
  "Jornada: Cliente",
  "Jornada: Gerente",
  "Jornada: Proprietário",
  "Arquitetura",
  "Segurança",
  "Riscos & Soluções",
  "Card Builder",
  "Estrutura Técnica",
  "Roadmap",
  "Próximos Passos",
];

const fonts = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap');
`;

const S = {
  bg: "#06090f",
  surface: "#0d1117",
  card: "#151b25",
  border: "#1e2a3a",
  text: "#e2e8f0",
  muted: "#7a8ba3",
  accent: "#f97316",
  accent2: "#fb923c",
  green: "#22c55e",
  blue: "#3b82f6",
  purple: "#a78bfa",
  red: "#ef4444",
  yellow: "#facc15",
  cyan: "#06b6d4",
};

const Pill = ({ children, color = S.accent }) => (
  <span style={{
    display: "inline-block", padding: "4px 12px", borderRadius: 20,
    background: `${color}15`, color, fontSize: 11, fontWeight: 700,
    border: `1px solid ${color}30`, letterSpacing: 0.5,
  }}>{children}</span>
);

const Card = ({ children, style = {}, accent }) => (
  <div style={{
    background: S.card, borderRadius: 14, padding: "20px 24px",
    border: `1px solid ${S.border}`,
    borderTop: accent ? `2px solid ${accent}` : undefined,
    ...style,
  }}>{children}</div>
);

const SectionTitle = ({ icon, title, sub }) => (
  <div style={{ marginBottom: 28 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
      <span style={{ fontSize: 22 }}>{icon}</span>
      <h2 style={{ margin: 0, fontSize: 24, fontWeight: 900, color: S.text, letterSpacing: -0.5 }}>{title}</h2>
    </div>
    {sub && <p style={{ margin: 0, color: S.muted, fontSize: 14, lineHeight: 1.6, maxWidth: 700 }}>{sub}</p>}
  </div>
);

const FlowStep = ({ num, title, desc, icon, color = S.accent, last }) => (
  <div style={{ display: "flex", gap: 16, position: "relative" }}>
    {!last && <div style={{ position: "absolute", left: 19, top: 42, width: 2, height: "calc(100% - 20px)", background: `${color}25` }} />}
    <div style={{
      width: 40, height: 40, borderRadius: 12, flexShrink: 0,
      background: `${color}15`, border: `1.5px solid ${color}40`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 16,
    }}>{icon}</div>
    <div style={{ paddingBottom: last ? 0 : 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
        <span style={{ fontSize: 10, fontWeight: 800, color, letterSpacing: 1 }}>PASSO {num}</span>
      </div>
      <div style={{ fontSize: 15, fontWeight: 700, color: S.text, marginBottom: 3 }}>{title}</div>
      <div style={{ fontSize: 12, color: S.muted, lineHeight: 1.6, maxWidth: 500 }}>{desc}</div>
    </div>
  </div>
);

const StatBox = ({ value, label, color = S.accent }) => (
  <div style={{ textAlign: "center", padding: "16px 12px" }}>
    <div style={{ fontSize: 28, fontWeight: 900, color, letterSpacing: -1 }}>{value}</div>
    <div style={{ fontSize: 11, color: S.muted, fontWeight: 600, marginTop: 4 }}>{label}</div>
  </div>
);

const RiskRow = ({ num, title, problem, solution, color }) => (
  <Card style={{ marginBottom: 12 }} accent={color}>
    <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
      <div style={{
        width: 32, height: 32, borderRadius: 8, flexShrink: 0,
        background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 14, fontWeight: 900, color,
      }}>{num}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 800, color: S.text, marginBottom: 6 }}>{title}</div>
        <div style={{ fontSize: 12, color: S.red, marginBottom: 4, lineHeight: 1.5 }}>
          <span style={{ fontWeight: 700 }}>Risco:</span> {problem}
        </div>
        <div style={{ fontSize: 12, color: S.green, lineHeight: 1.5 }}>
          <span style={{ fontWeight: 700 }}>Solução:</span> {solution}
        </div>
      </div>
    </div>
  </Card>
);

// ========= SLIDE COMPONENTS =========

const SlideCapa = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "70vh", textAlign: "center", position: "relative" }}>
    <div style={{
      position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
      width: 400, height: 400, borderRadius: "50%",
      background: `radial-gradient(circle, ${S.accent}08 0%, transparent 70%)`,
      pointerEvents: "none",
    }} />
    <div style={{
      width: 80, height: 80, borderRadius: 22, marginBottom: 24,
      background: `linear-gradient(135deg, ${S.accent}, ${S.red})`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 38, fontWeight: 900, color: "#fff",
      boxShadow: `0 20px 60px ${S.accent}30`,
    }}>R</div>
    <h1 style={{ margin: 0, fontSize: 48, fontWeight: 900, letterSpacing: 6, color: S.text }}>REVISIT</h1>
    <p style={{ color: S.accent, fontSize: 16, fontWeight: 700, letterSpacing: 3, margin: "12px 0 32px", textTransform: "uppercase" }}>
      Sistema de Fidelidade Digital
    </p>
    <p style={{ color: S.muted, fontSize: 15, lineHeight: 1.8, maxWidth: 520, margin: "0 auto 40px" }}>
      Plataforma SaaS white-label que transforma a carteira digital do celular dos clientes
      em um programa de fidelidade completo para bares e restaurantes.
    </p>
    <div style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "center" }}>
      {[
        ["Apple Wallet", "📱"], ["Google Wallet", "🤖"], ["Push Notifications", "🔔"],
        ["Ranks Dinâmicos", "👑"], ["Multi-Tenant SaaS", "🏢"], ["Cashback & Rewards", "💰"]
      ].map(([label, icon]) => (
        <div key={label} style={{
          padding: "10px 18px", borderRadius: 10,
          background: `${S.accent}08`, border: `1px solid ${S.accent}20`,
          fontSize: 12, fontWeight: 600, color: S.muted,
          display: "flex", alignItems: "center", gap: 8,
        }}>
          <span style={{ fontSize: 16 }}>{icon}</span> {label}
        </div>
      ))}
    </div>
    <div style={{ marginTop: 48, padding: "14px 28px", borderRadius: 12, background: S.card, border: `1px solid ${S.border}` }}>
      <span style={{ color: S.muted, fontSize: 12 }}>Apresentação do Projeto — </span>
      <span style={{ color: S.accent, fontSize: 12, fontWeight: 700 }}>Fevereiro 2026</span>
    </div>
  </div>
);

const SlideProblema = () => (
  <div>
    <SectionTitle icon="🔥" title="O Problema" sub="Por que restaurantes precisam de um sistema de fidelidade digital?" />
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginBottom: 28 }}>
      {[
        { icon: "📇", title: "Cartão físico é descartável", desc: "O cliente perde, esquece em casa, ou joga fora. A taxa de retenção de cartões de papel é inferior a 20%. O investimento em fidelização literalmente vai pro lixo." },
        { icon: "📊", title: "Zero dados sobre o cliente", desc: "O restaurante não sabe quantas vezes o cliente voltou, quanto gastou, qual seu ticket médio, ou há quanto tempo não aparece. Decisões são tomadas no escuro." },
        { icon: "📢", title: "Sem canal de comunicação", desc: "Não existe forma de avisar o cliente sobre promoções, eventos ou que ele está prestes a ganhar uma recompensa. O único canal é a sorte dele passar na frente." },
        { icon: "💸", title: "Custo de aquisição vs. retenção", desc: "Atrair um cliente novo custa 5-7x mais que manter um existente. Restaurantes investem em marketing de aquisição e ignoram a retenção, que é onde está o lucro real." },
      ].map((item) => (
        <Card key={item.title} accent={S.red}>
          <div style={{ fontSize: 28, marginBottom: 12 }}>{item.icon}</div>
          <div style={{ fontSize: 15, fontWeight: 800, color: S.text, marginBottom: 8 }}>{item.title}</div>
          <div style={{ fontSize: 12, color: S.muted, lineHeight: 1.7 }}>{item.desc}</div>
        </Card>
      ))}
    </div>
    <Card style={{ background: `${S.red}08`, borderColor: `${S.red}25` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 24 }}>💡</span>
        <div>
          <div style={{ fontSize: 14, fontWeight: 800, color: S.text, marginBottom: 4 }}>Dado de mercado</div>
          <div style={{ fontSize: 13, color: S.muted, lineHeight: 1.7 }}>
            Programas de fidelidade bem executados aumentam a frequência de visitas em 20-35% e o ticket médio em 15-25%.
            Clientes fidelizados representam até 80% da receita recorrente de um restaurante.
            No Brasil, menos de 5% dos restaurantes independentes possuem algum programa de fidelidade digital.
          </div>
        </div>
      </div>
    </Card>
  </div>
);

const SlideSolucao = () => (
  <div>
    <SectionTitle icon="🚀" title="A Solução: Revisit" sub="Uma plataforma SaaS completa que qualquer restaurante contrata e começa a usar em minutos." />
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16, marginBottom: 24 }}>
      {[
        { icon: "💳", title: "Cartão na Wallet", desc: "Cartão digital direto no Apple Wallet e Google Wallet. Sempre no bolso, nunca perde. Atualiza automaticamente com saldo de pontos e rank.", color: S.accent },
        { icon: "⭐", title: "Sistema de Ranks", desc: "Ranks configuráveis (Bronze → Prata → Gold → VIP). A cor do cartão muda conforme o rank sobe. Nomes, níveis e recompensas 100% customizáveis.", color: S.yellow },
        { icon: "💰", title: "Cashback & Rewards", desc: "O proprietário escolhe: cashback em reais, produtos grátis por pontos, ou desconto progressivo por rank. Cada restaurante configura seu modelo.", color: S.green },
        { icon: "🔔", title: "Push Notifications", desc: "Atualização do cartão na wallet gera notificação direta no celular. Canal de comunicação sem depender de app ou e-mail.", color: S.purple },
        { icon: "📊", title: "Dashboard Completo", desc: "O proprietário vê tudo: visitas, clientes ativos, ranking, resgates, novos cadastros. Dados que transformam decisões em resultados.", color: S.blue },
        { icon: "🏢", title: "White-Label SaaS", desc: "Cada restaurante tem seu próprio programa com sua marca, cores e identidade. O cliente final nunca vê o nome 'Revisit'.", color: S.cyan },
      ].map((item) => (
        <Card key={item.title} accent={item.color}>
          <div style={{ fontSize: 28, marginBottom: 12 }}>{item.icon}</div>
          <div style={{ fontSize: 15, fontWeight: 800, color: S.text, marginBottom: 6 }}>{item.title}</div>
          <div style={{ fontSize: 12, color: S.muted, lineHeight: 1.7 }}>{item.desc}</div>
        </Card>
      ))}
    </div>
    <Card style={{ background: `${S.green}08`, borderColor: `${S.green}25` }}>
      <div style={{ fontSize: 14, fontWeight: 800, color: S.green, marginBottom: 6 }}>🎯 Proposta de valor em uma frase</div>
      <div style={{ fontSize: 15, color: S.text, lineHeight: 1.7, fontWeight: 500 }}>
        O restaurante contrata o Revisit, configura seu programa de fidelidade em minutos, e seus clientes recebem um cartão digital na wallet do celular que acumula pontos a cada visita — sem app, sem cartão físico, sem complicação.
      </div>
    </Card>
  </div>
);

const SlideComoFunciona = () => (
  <div>
    <SectionTitle icon="⚙️" title="Como Funciona — Visão Geral"
      sub="O fluxo completo desde a contratação pelo restaurante até o cliente resgatando recompensas." />
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
      <Card accent={S.accent}>
        <div style={{ fontSize: 11, fontWeight: 800, color: S.accent, letterSpacing: 1, marginBottom: 16 }}>FASE A — SETUP DO RESTAURANTE</div>
        <FlowStep num={1} icon="📝" title="Proprietário cria conta no Revisit" desc="Cadastra o restaurante, nome, logo e informações básicas na plataforma." color={S.accent} />
        <FlowStep num={2} icon="🎨" title="Configura o programa de fidelidade" desc="Define ranks (nomes, nº de visitas), tipo de recompensa (cashback, desconto ou produto), e multiplica­dores de pontos por rank." color={S.accent} />
        <FlowStep num={3} icon="💳" title="Monta o design do cartão" desc="Usa o Card Builder para personalizar cores, logo e textos do cartão digital para cada rank. Preview em tempo real de como fica no iPhone e Android." color={S.accent} />
        <FlowStep num={4} icon="🔗" title="Gera o link para o site" desc="A plataforma gera um link ou botão embed que o proprietário coloca no site do restaurante: 'Entre pro nosso Clube'." color={S.accent} last />
      </Card>
      <Card accent={S.blue}>
        <div style={{ fontSize: 11, fontWeight: 800, color: S.blue, letterSpacing: 1, marginBottom: 16 }}>FASE B — CADASTRO DO CLIENTE</div>
        <FlowStep num={5} icon="🌐" title="Cliente clica no botão no site" desc="Ao visitar o site do restaurante, o cliente vê o botão 'Entre pro Clube' e clica." color={S.blue} />
        <FlowStep num={6} icon="🎯" title="Redirecionado para landing do clube" desc="Landing page com a marca do restaurante (white-label). Mostra benefícios do programa e formulário de cadastro." color={S.blue} />
        <FlowStep num={7} icon="📱" title="Cadastra nome + telefone" desc="Cadastro mínimo e rápido: apenas nome e telefone. Sem e-mail, sem senha, sem atrito." color={S.blue} />
        <FlowStep num={8} icon="✅" title="Recebe cartão na wallet" desc="Sistema gera cartão digital com código único (ex: #0171-4) e o cliente adiciona à Apple Wallet ou Google Wallet. Pronto para usar." color={S.blue} last />
      </Card>
      <Card accent={S.green}>
        <div style={{ fontSize: 11, fontWeight: 800, color: S.green, letterSpacing: 1, marginBottom: 16 }}>FASE C — CICLO DE FIDELIZAÇÃO</div>
        <FlowStep num={9} icon="🍽️" title="Cliente visita o restaurante" desc="Consome normalmente. Na hora de pagar, informa o número do seu cartão de fidelidade ao gerente." color={S.green} />
        <FlowStep num={10} icon="💵" title="Gerente registra a venda" desc="No painel simplificado, digita o nº do cartão e o valor. Sistema valida com dígito verificador e mostra confirmação com nome do cliente." color={S.green} />
        <FlowStep num={11} icon="⭐" title="Pontos creditados automaticamente" desc="O sistema calcula os pontos baseado no rank atual do cliente e no multiplicador configurado. Cartão na wallet atualiza automaticamente." color={S.green} />
        <FlowStep num={12} icon="🎁" title="Resgate de recompensas" desc="Quando o cliente acumula pontos suficientes, o gerente confirma o resgate no sistema. Pontos são debitados e o cartão atualiza." color={S.green} last />
      </Card>
    </div>
  </div>
);

const SlideJornadaCliente = () => (
  <div>
    <SectionTitle icon="👤" title="Jornada do Cliente Final"
      sub="O cliente não acessa nenhuma plataforma ou app. A única interface dele é o cartão na carteira digital do celular." />
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
      <Card accent={S.blue}>
        <div style={{ fontSize: 13, fontWeight: 800, color: S.blue, marginBottom: 16 }}>📱 O que o cliente vê no cartão</div>
        {["Nome do restaurante + logo", "Seu nome", "Número do cartão (ex: #0171-4)", "Saldo de pontos atual", "Rank atual (Bronze, Gold, VIP...)", "Cor do cartão muda conforme o rank", "QR Code / Barcode (futuro)"].map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0" }}>
            <div style={{ width: 6, height: 6, borderRadius: 3, background: S.blue, flexShrink: 0 }} />
            <span style={{ fontSize: 13, color: S.text }}>{item}</span>
          </div>
        ))}
      </Card>
      <Card accent={S.green}>
        <div style={{ fontSize: 13, fontWeight: 800, color: S.green, marginBottom: 16 }}>🔔 Quando recebe notificações</div>
        {[
          "Pontos creditados após uma compra",
          "Subiu de rank (ex: de Prata → Gold)",
          "Nova recompensa disponível",
          "Promoção especial do restaurante",
          "Lembrete de pontos prestes a expirar",
          "Boas-vindas ao programa",
          "Aniversário / data especial",
        ].map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0" }}>
            <div style={{ width: 6, height: 6, borderRadius: 3, background: S.green, flexShrink: 0 }} />
            <span style={{ fontSize: 13, color: S.text }}>{item}</span>
          </div>
        ))}
      </Card>
    </div>
    <Card>
      <div style={{ fontSize: 13, fontWeight: 800, color: S.yellow, marginBottom: 14 }}>👑 Sistema de Ranks — Evolução Visual</div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
        {[
          { name: "BRONZE", color: "#cd7f32", visits: "0+", bg: "#cd7f3218" },
          { name: "PRATA", color: "#b0b0b0", visits: "10+", bg: "#b0b0b018" },
          { name: "GOLD", color: "#facc15", visits: "30+", bg: "#facc1518" },
          { name: "VIP", color: "#f97316", visits: "200+", bg: "#f9731618" },
        ].map((r, i) => (
          <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
              padding: "14px 22px", borderRadius: 12,
              background: r.bg, border: `2px solid ${r.color}50`,
              textAlign: "center", minWidth: 100,
            }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: r.color, letterSpacing: 1 }}>{r.name}</div>
              <div style={{ fontSize: 10, color: S.muted, marginTop: 4 }}>{r.visits} visitas</div>
            </div>
            {i < 3 && <span style={{ color: S.muted, fontSize: 18 }}>→</span>}
          </div>
        ))}
      </div>
      <div style={{ fontSize: 12, color: S.muted, marginTop: 14, lineHeight: 1.7, textAlign: "center" }}>
        Nomes, cores, nº de visitas e multiplicadores são 100% configuráveis pelo proprietário do restaurante.
        A cor do cartão na wallet muda automaticamente quando o cliente sobe de rank.
      </div>
    </Card>
  </div>
);

const SlideJornadaGerente = () => (
  <div>
    <SectionTitle icon="📋" title="Jornada do Gerente"
      sub="O gerente tem acesso a um painel web simplificado com UMA função: registrar vendas e confirmar resgates." />
    <div style={{ marginBottom: 24 }}>
      <Card accent={S.green}>
        <div style={{ fontSize: 13, fontWeight: 800, color: S.green, marginBottom: 20 }}>Fluxo de Registro de Venda</div>
        <FlowStep num={1} icon="🔐" title="Login no painel" desc="Acesso por e-mail + senha. Permissão restrita: só vê funcionalidades de operação, sem acesso a configurações ou dashboard." color={S.green} />
        <FlowStep num={2} icon="🔢" title="Digita o número do cartão" desc="Input numérico com validação por dígito verificador. Se digitar errado, o sistema rejeita ANTES de prosseguir." color={S.green} />
        <FlowStep num={3} icon="👤" title="Tela de confirmação" desc="Sistema exibe: 'Cliente: João Silva | Rank: Gold | Pontos: 450'. Gerente confirma visualmente que é o cliente certo." color={S.yellow} />
        <FlowStep num={4} icon="💵" title="Registra o valor da venda" desc="Digita o valor consumido (ex: R$ 100). Sistema calcula automaticamente os pontos baseado no rank e multiplicador." color={S.green} />
        <FlowStep num={5} icon="✅" title="Confirmação final" desc="'R$ 100 → 200 pontos para João Silva. Confirmar?' Dois passos de confirmação eliminam erros." color={S.green} last />
      </Card>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      <Card accent={S.accent}>
        <div style={{ fontSize: 13, fontWeight: 800, color: S.accent, marginBottom: 12 }}>🎁 Fluxo de Resgate</div>
        <div style={{ fontSize: 12, color: S.muted, lineHeight: 1.8 }}>
          1. Cliente pede para resgatar recompensa<br />
          2. Gerente busca o cartão no painel<br />
          3. Sistema mostra recompensas disponíveis<br />
          4. Gerente seleciona e confirma<br />
          5. Pontos debitados, cartão atualiza
        </div>
      </Card>
      <Card accent={S.red}>
        <div style={{ fontSize: 13, fontWeight: 800, color: S.red, marginBottom: 12 }}>🛡️ Proteção contra Erro</div>
        <div style={{ fontSize: 12, color: S.muted, lineHeight: 1.8 }}>
          <b style={{ color: S.text }}>Dígito verificador:</b> #171 → #0171-4. Se digitar #0172-4, sistema rejeita. Elimina ~95% dos erros de digitação.<br /><br />
          <b style={{ color: S.text }}>Dupla confirmação:</b> sempre mostra nome do cliente antes de registrar. Impossível creditar pontos pra pessoa errada sem ignorar a tela de confirmação.
        </div>
      </Card>
    </div>
  </div>
);

const SlideJornadaProprietario = () => (
  <div>
    <SectionTitle icon="👑" title="Dashboard do Proprietário"
      sub="Painel completo com tudo que o dono do restaurante precisa para gerenciar seu programa de fidelidade." />
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 14 }}>
      {[
        {
          icon: "📊", title: "Analytics", color: S.blue,
          items: ["KPIs em tempo real (visitas, novos clientes, resgates)", "Gráficos de visitas por período", "Distribuição de clientes por rank", "Ticket médio dos fidelizados vs. não-fidelizados", "Taxa de retorno e frequência de visitas", "ROI do programa de fidelidade"]
        },
        {
          icon: "⚙️", title: "Configurações do Programa", color: S.accent,
          items: ["Definir nomes dos ranks (Bronze, Gold, VIP...)", "Definir nº de visitas para cada rank", "Escolher tipo: cashback, desconto % ou produto", "Multiplicador de pontos por rank", "Cadastrar recompensas e custo em pontos", "Configurar expiração de pontos (opcional)"]
        },
        {
          icon: "🎨", title: "Card Builder", color: S.purple,
          items: ["Editor visual do cartão para cada rank", "Upload de logo do restaurante", "Escolher cor de fundo, texto e destaques", "Definir campos visíveis no cartão", "Preview real Apple Wallet / Google Wallet", "Templates prontos para começar rápido"]
        },
        {
          icon: "🔔", title: "Comunicação & CRM", color: S.green,
          items: ["Enviar notificações via atualização do cartão", "Segmentar por rank (ex: só para VIPs)", "Mensagens de boas-vindas automáticas", "Alertas de mudança de rank", "Lembretes de pontos prestes a expirar", "Campanhas promocionais programáveis"]
        },
        {
          icon: "👥", title: "Gestão de Clientes", color: S.cyan,
          items: ["Lista completa com busca e filtros", "Perfil individual com histórico de visitas", "Filtrar por rank, últimas visitas, pontos", "Exportar base para CSV / PDF", "Identificar clientes inativos", "Top clientes por frequência e gasto"]
        },
        {
          icon: "🔧", title: "Operações", color: S.yellow,
          items: ["Cadastrar e gerenciar gerentes", "Definir permissões por usuário", "Log completo de todas as vendas registradas", "Auditoria: quem registrou, quando, quanto", "Alertas de atividades suspeitas", "Widget / botão para embed no site"]
        },
      ].map((mod) => (
        <Card key={mod.title} accent={mod.color} style={{ padding: "16px 18px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <span style={{ fontSize: 20 }}>{mod.icon}</span>
            <span style={{ fontSize: 14, fontWeight: 800, color: S.text }}>{mod.title}</span>
          </div>
          {mod.items.map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "3px 0" }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: `${mod.color}80`, flexShrink: 0, marginTop: 5 }} />
              <span style={{ fontSize: 11.5, color: S.muted, lineHeight: 1.5 }}>{item}</span>
            </div>
          ))}
        </Card>
      ))}
    </div>
  </div>
);

const SlideArquitetura = () => (
  <div>
    <SectionTitle icon="🏗️" title="Arquitetura Técnica"
      sub="Stack moderna, escalável e pronta para centenas de restaurantes simultâneos." />
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginBottom: 20 }}>
      {[
        {
          layer: "FRONTEND", color: S.blue,
          techs: [
            ["Next.js 14", "Framework React com SSR, App Router e API Routes integradas"],
            ["TypeScript", "Tipagem estática para evitar bugs e facilitar manutenção"],
            ["Tailwind CSS", "Design system consistente e responsivo"],
            ["Shadcn/ui", "Componentes profissionais pré-construídos"],
          ]
        },
        {
          layer: "BACKEND", color: S.green,
          techs: [
            ["Next.js API Routes", "Endpoints REST integrados ao frontend, sem servidor separado"],
            ["Prisma ORM", "Queries seguras com tipagem automática e migrations"],
            ["NextAuth.js", "Autenticação com roles (Owner, Manager)"],
            ["Zod", "Validação de dados em runtime"],
          ]
        },
        {
          layer: "WALLET PASSES", color: S.accent,
          techs: [
            ["Apple Wallet (PassKit)", "Gera arquivos .pkpass assinados com certificado Apple"],
            ["Google Wallet API", "Gera passes via Google Wallet Passes API"],
            ["passkit-generator", "Biblioteca Node.js para criar e atualizar passes"],
            ["APNs + FCM", "Push para atualizar cartões em tempo real"],
          ]
        },
        {
          layer: "INFRAESTRUTURA", color: S.purple,
          techs: [
            ["PostgreSQL", "Banco relacional robusto com suporte a JSON e Row Level Security"],
            ["Redis", "Cache de sessões e filas de notificações"],
            ["Vercel", "Deploy automático, CDN global, SSL incluído"],
            ["AWS S3 / Cloudflare R2", "Armazenamento de logos, imagens e assets dos cards"],
          ]
        },
      ].map((section) => (
        <Card key={section.layer} accent={section.color}>
          <Pill color={section.color}>{section.layer}</Pill>
          <div style={{ marginTop: 14 }}>
            {section.techs.map(([name, desc]) => (
              <div key={name} style={{ marginBottom: 10 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: S.text }}>{name}</div>
                <div style={{ fontSize: 11, color: S.muted, lineHeight: 1.5 }}>{desc}</div>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
    <Card>
      <div style={{ fontSize: 13, fontWeight: 800, color: S.cyan, marginBottom: 10 }}>🔑 Por que PostgreSQL e não MySQL?</div>
      <div style={{ fontSize: 12, color: S.muted, lineHeight: 1.8 }}>
        <b style={{ color: S.text }}>JSON nativo:</b> configurações flexíveis de cada restaurante (ranks, cores, multiplicadores) armazenadas como JSON sem precisar de dezenas de tabelas auxiliares.{" "}
        <b style={{ color: S.text }}>Row Level Security:</b> isolamento de dados entre restaurantes (tenants) garantido a nível de banco, não apenas por código.{" "}
        <b style={{ color: S.text }}>Full-text search:</b> busca de clientes por nome sem depender de ferramenta externa.{" "}
        <b style={{ color: S.text }}>Escalabilidade:</b> para 100+ restaurantes com milhares de clientes cada, Postgres performa significativamente melhor em queries analíticas e joins complexos.
      </div>
    </Card>
  </div>
);

const SlideSeguranca = () => (
  <div>
    <SectionTitle icon="🛡️" title="Segurança & Multi-Tenancy"
      sub="Com 100+ restaurantes na plataforma, a segurança e isolamento de dados é absolutamente crítica." />
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginBottom: 20 }}>
      <Card accent={S.red}>
        <div style={{ fontSize: 14, fontWeight: 800, color: S.red, marginBottom: 14 }}>🔒 Isolamento Multi-Tenant</div>
        <div style={{ fontSize: 12, color: S.muted, lineHeight: 1.8 }}>
          Cada restaurante é um <b style={{ color: S.text }}>tenant isolado</b>. Toda query no banco é filtrada automaticamente por restaurantId via middleware do Prisma. Isso significa que mesmo que um bug no código esqueça de filtrar, o banco impede acesso cruzado.
          <br /><br />
          Se um restaurante A consulta seus clientes, é fisicamente impossível ver dados do restaurante B. Isso é garantido a nível de banco (Row Level Security), não apenas por lógica de aplicação.
        </div>
      </Card>
      <Card accent={S.green}>
        <div style={{ fontSize: 14, fontWeight: 800, color: S.green, marginBottom: 14 }}>👥 Controle de Acesso (RBAC)</div>
        <div style={{ fontSize: 12, color: S.muted, lineHeight: 1.8 }}>
          <b style={{ color: S.text }}>Proprietário (Owner):</b> acesso total ao dashboard, configurações, card builder, push, relatórios e gestão de gerentes.
          <br /><br />
          <b style={{ color: S.text }}>Gerente (Manager):</b> acesso restrito apenas à busca de clientes e registro de vendas/resgates. Sem configurações, sem analytics.
          <br /><br />
          <b style={{ color: S.text }}>Admin Revisit (interno):</b> nós teremos acesso administrativo para suporte, onboarding e monitoramento da plataforma.
        </div>
      </Card>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
      {[
        { icon: "🔑", title: "Certificados Apple", desc: "Uma conta Apple Developer ($99/ano) assina passes de todos os restaurantes. Processo de renovação automatizado para evitar expiração." },
        { icon: "📝", title: "Logs de Auditoria", desc: "Toda venda registrada salva: quem fez, quando, quanto, para qual cliente. Rastreabilidade completa para o proprietário." },
        { icon: "🚨", title: "Alertas de Fraude", desc: "Sistema detecta padrões suspeitos: vendas repetidas no mesmo cliente, valores atípicos, operações fora do horário. Alerta o proprietário automaticamente." },
        { icon: "🔐", title: "Dados Criptografados", desc: "Dados pessoais (nome, telefone) criptografados em trânsito (HTTPS) e em repouso. Conformidade com LGPD." },
      ].map((item) => (
        <Card key={item.title}>
          <div style={{ fontSize: 22, marginBottom: 8 }}>{item.icon}</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: S.text, marginBottom: 6 }}>{item.title}</div>
          <div style={{ fontSize: 11, color: S.muted, lineHeight: 1.7 }}>{item.desc}</div>
        </Card>
      ))}
    </div>
  </div>
);

const SlideRiscos = () => (
  <div>
    <SectionTitle icon="⚠️" title="Riscos Identificados & Soluções"
      sub="Todo projeto tem riscos. O que diferencia um bom projeto é identificar e resolver esses riscos antes que se tornem problemas." />
    <RiskRow num={1} color={S.red} title="Erro na digitação do número do cartão"
      problem="Gerente digita número errado e credita pontos para o cliente errado. Gera reclamação e perda de confiança no sistema."
      solution="Dígito verificador algorítmico (como CPF). #171 → #0171-4. Se digitar errado, sistema rejeita. Tela de confirmação com nome do cliente antes de registrar. Dupla validação elimina praticamente 100% dos erros." />
    <RiskRow num={2} color={S.accent} title="Fraude interna por gerentes"
      problem="Gerente registra vendas fantasma para dar pontos a amigos/familiares. Restaurante perde dinheiro com resgates não-legítimos."
      solution="Logs completos de auditoria vinculados ao gerente. Alertas automáticos para o proprietário: muitas vendas baixas para o mesmo cliente, vendas fora do horário de funcionamento, picos atípicos. Dashboard de compliance." />
    <RiskRow num={3} color={S.purple} title="Cartão desatualizado (offline)"
      problem="Cartão na wallet mostra saldo de pontos antigo porque o celular estava offline. Cliente reclama no caixa que 'tem pontos' quando na verdade já resgatou."
      solution="Fonte de verdade é SEMPRE o servidor. O gerente consulta o saldo real no painel antes de qualquer resgate. O cartão na wallet é informativo; o sistema do gerente é oficial." />
    <RiskRow num={4} color={S.blue} title="Onboarding demorado = não escala"
      problem="Se cada restaurante precisar de suporte manual para configurar, não conseguimos operar 100+ clientes. Custo operacional inviabiliza o negócio."
      solution="Wizard de onboarding self-service em 4 passos (< 15 min). Templates prontos de programas de fidelidade. Vídeos tutoriais curtos. Chat de suporte apenas para dúvidas, não para setup." />
    <RiskRow num={5} color={S.green} title="Limitações de Push Notification"
      problem="Apple Wallet não suporta push marketing tradicional. O proprietário espera enviar promoção e o push não funciona como WhatsApp."
      solution="Comunicação clara: push funciona via atualização do cartão (mudar um campo = notificação). Não é push livre. Para marketing ativo, integrar SMS/WhatsApp via Twilio como canal complementar." />
    <RiskRow num={6} color={S.yellow} title="Cliente desinstala o cartão"
      problem="Se o cliente remove o cartão da wallet, perdemos o canal de comunicação. Sem app, não tem como recuperar."
      solution="Cadastro obrigatório com telefone. Se o cliente desinstalar, temos o número para re-engajar via SMS/WhatsApp. Link de re-download do cartão sempre disponível. Sistema rastreia 'churned cards' para o proprietário agir." />
    <RiskRow num={7} color={S.cyan} title="Expiração do certificado Apple"
      problem="Se o certificado Apple expirar, TODOS os cartões de TODOS os restaurantes param de atualizar simultaneamente."
      solution="Monitoramento automatizado de expiração com alerta 60/30/7 dias antes. Processo de renovação documentado e testado. Redundância: dois certificados em rotação." />
  </div>
);

const SlideCardBuilder = () => (
  <div>
    <SectionTitle icon="🎨" title="Card Builder — Limitações & Realidade"
      sub="O Apple Wallet e Google Wallet têm layouts FIXOS. O builder trabalha dentro dessas restrições." />
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
      <Card accent={S.blue}>
        <div style={{ fontSize: 13, fontWeight: 800, color: S.blue, marginBottom: 14 }}>📱 Apple Wallet — Campos Disponíveis</div>
        <div style={{
          background: S.surface, borderRadius: 12, padding: 20, border: `1px solid ${S.border}`,
          position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 80, background: `linear-gradient(135deg, ${S.accent}40, ${S.red}40)`, borderRadius: "12px 12px 0 0" }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: S.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 900, color: "#fff" }}>R</div>
              <span style={{ fontSize: 10, color: "#fff", fontWeight: 600, background: "#0003", padding: "2px 8px", borderRadius: 4 }}>← Logo</span>
            </div>
            <div style={{ fontSize: 9, color: "#fff9", marginBottom: 2 }}>← Strip Image (banner)</div>
            <div style={{ height: 40, background: `${S.accent}20`, borderRadius: 6, marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 10, color: S.accent }}>Imagem customizável</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <div>
                <div style={{ fontSize: 9, color: S.muted }}>PONTOS</div>
                <div style={{ fontSize: 18, fontWeight: 900, color: S.text }}>450</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 9, color: S.muted }}>RANK</div>
                <div style={{ fontSize: 14, fontWeight: 800, color: S.yellow }}>GOLD</div>
              </div>
            </div>
            <div style={{ borderTop: `1px solid ${S.border}`, paddingTop: 8 }}>
              <div style={{ fontSize: 9, color: S.muted }}>CLIENTE</div>
              <div style={{ fontSize: 12, color: S.text, fontWeight: 600 }}>João Silva</div>
              <div style={{ fontSize: 9, color: S.muted, marginTop: 4 }}>CARTÃO</div>
              <div style={{ fontSize: 12, color: S.text, fontFamily: "monospace" }}>#0171-4</div>
            </div>
            <div style={{ marginTop: 10, background: "#fff", borderRadius: 6, padding: 8, textAlign: "center" }}>
              <div style={{ fontSize: 10, color: "#000", fontWeight: 600 }}>|||| BARCODE ||||</div>
            </div>
          </div>
        </div>
      </Card>
      <Card accent={S.accent}>
        <div style={{ fontSize: 13, fontWeight: 800, color: S.accent, marginBottom: 14 }}>🎨 O que é customizável</div>
        {[
          { field: "Logo", desc: "Imagem do restaurante (160x50px)", editable: true },
          { field: "Strip Image", desc: "Banner decorativo superior", editable: true },
          { field: "Cor de fundo", desc: "Cor por rank (muda automaticamente)", editable: true },
          { field: "Cor do texto", desc: "Contraste automático com o fundo", editable: true },
          { field: "Nome do programa", desc: "Ex: 'Clube Sabor', 'Fidelidade Premium'", editable: true },
          { field: "Campos visíveis", desc: "Escolher quais dados mostrar", editable: true },
          { field: "Tipo de barcode", desc: "QR Code, Code128, PDF417", editable: true },
          { field: "Layout geral", desc: "Fixo pelo Apple/Google — não editável", editable: false },
          { field: "Posição dos campos", desc: "Fixo pelo padrão — não editável", editable: false },
          { field: "Tamanho do cartão", desc: "Fixo — padrão wallet", editable: false },
        ].map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "5px 0", borderBottom: `1px solid ${S.border}20` }}>
            <div style={{
              width: 20, height: 20, borderRadius: 4, flexShrink: 0,
              background: item.editable ? `${S.green}20` : `${S.red}20`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 11,
            }}>{item.editable ? "✅" : "🔒"}</div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: S.text }}>{item.field}</div>
              <div style={{ fontSize: 10, color: S.muted }}>{item.desc}</div>
            </div>
          </div>
        ))}
      </Card>
    </div>
    <Card style={{ background: `${S.yellow}08`, borderColor: `${S.yellow}20` }}>
      <div style={{ fontSize: 12, color: S.muted, lineHeight: 1.8 }}>
        <b style={{ color: S.yellow }}>⚠️ Importante:</b> o Apple Wallet e Google Wallet possuem layouts predefinidos. Não é possível criar um design totalmente livre como um card HTML. O Card Builder trabalhará dentro dessas restrições,
        oferecendo customização de cores, imagens e textos — mas o posicionamento dos elementos é controlado pela Apple/Google. O preview no builder mostra exatamente como ficará no celular do cliente.
      </div>
    </Card>
  </div>
);

const SlideEstrutura = () => (
  <div>
    <SectionTitle icon="📁" title="Estrutura do Projeto"
      sub="Monorepo organizado com Turborepo — frontend, backend e serviços compartilhados em um único repositório." />
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      <Card accent={S.blue}>
        <div style={{ fontSize: 13, fontWeight: 800, color: S.blue, marginBottom: 14 }}>📂 Organização de Pastas</div>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, lineHeight: 2 }}>
          {[
            { t: "revisit/", c: S.accent, d: 0 },
            { t: "├─ apps/web/", c: S.blue, d: 0 },
            { t: "│  ├─ (auth)/", c: S.purple, d: 1, n: "login, registro" },
            { t: "│  ├─ (dashboard)/", c: S.accent, d: 1, n: "proprietário" },
            { t: "│  ├─ (manager)/", c: S.green, d: 1, n: "gerente" },
            { t: "│  ├─ (public)/", c: S.cyan, d: 1, n: "landing, cadastro" },
            { t: "│  ├─ api/", c: S.red, d: 1, n: "endpoints REST" },
            { t: "│  ├─ components/", c: S.muted, d: 1 },
            { t: "│  ├─ lib/", c: S.muted, d: 1, n: "wallet, prisma, auth" },
            { t: "│  └─ hooks/", c: S.muted, d: 1 },
            { t: "├─ packages/", c: S.purple, d: 0 },
            { t: "│  ├─ database/", c: S.purple, d: 1, n: "schema Prisma" },
            { t: "│  ├─ wallet/", c: S.accent, d: 1, n: "geração de passes" },
            { t: "│  ├─ notifications/", c: S.red, d: 1, n: "push APNs/FCM" },
            { t: "│  └─ shared/", c: S.muted, d: 1, n: "types, validações" },
          ].map((item, i) => (
            <div key={i}>
              <span style={{ color: item.c }}>{item.t}</span>
              {item.n && <span style={{ color: S.muted, fontSize: 10 }}> ← {item.n}</span>}
            </div>
          ))}
        </div>
      </Card>
      <Card accent={S.purple}>
        <div style={{ fontSize: 13, fontWeight: 800, color: S.purple, marginBottom: 14 }}>🗄️ Modelos do Banco de Dados</div>
        {[
          { name: "Restaurant", desc: "Cada restaurante é um tenant. Nome, slug, logo, configurações (JSON), plano.", color: S.accent },
          { name: "User", desc: "Proprietários e gerentes. Role-based (OWNER / MANAGER). Vinculado ao restaurante.", color: S.blue },
          { name: "Customer", desc: "Cliente final. Nome, telefone, nº do cartão, pontos, visitas, rankId.", color: S.green },
          { name: "Card", desc: "Cartão digital. serialNumber, passTypeId, walletType (apple/google), design JSON.", color: S.yellow },
          { name: "Rank", desc: "Configuração de rank. Nome, minVisits, cor, multiplicador, desconto %.", color: S.cyan },
          { name: "Sale", desc: "Venda registrada. Valor, pontos gerados, quem registrou, quando.", color: S.purple },
          { name: "Redemption", desc: "Resgate. Tipo (cashback/produto/desconto), valor, data.", color: S.red },
          { name: "CardDesign", desc: "Design por rank. bgColor, textColor, logoUrl, stripImage.", color: S.accent },
          { name: "PushLog", desc: "Notificação enviada. Título, corpo, targetRank, status.", color: S.muted },
        ].map((model) => (
          <div key={model.name} style={{ marginBottom: 10, paddingLeft: 10, borderLeft: `2px solid ${model.color}40` }}>
            <span style={{ fontSize: 12, fontWeight: 800, color: model.color, fontFamily: "'JetBrains Mono', monospace" }}>{model.name}</span>
            <div style={{ fontSize: 10.5, color: S.muted, lineHeight: 1.5 }}>{model.desc}</div>
          </div>
        ))}
      </Card>
    </div>
  </div>
);

const SlideRoadmap = () => (
  <div>
    <SectionTitle icon="📅" title="Roadmap de Desenvolvimento"
      sub="5 fases em aproximadamente 10 semanas, da fundação ao lançamento com restaurante piloto." />
    {[
      {
        phase: "FASE 1", title: "Fundação", weeks: "Semanas 1-2", color: S.blue, icon: "🏗️",
        desc: "Setup completo do projeto e infraestrutura base.",
        tasks: [
          "Monorepo com Turborepo + Next.js 14 + TypeScript",
          "PostgreSQL + Prisma schema com todos os models",
          "Autenticação com NextAuth (Owner, Manager, Admin)",
          "Multi-tenancy: middleware de isolamento por restaurantId",
          "CI/CD na Vercel + ambiente de staging",
        ]
      },
      {
        phase: "FASE 2", title: "Wallet & Cartões", weeks: "Semanas 3-4", color: S.green, icon: "💳",
        desc: "Geração de cartões digitais e landing de cadastro.",
        tasks: [
          "Geração de passes Apple Wallet (.pkpass) com certificado",
          "Integração Google Wallet Passes API",
          "Sistema de número de cartão com dígito verificador",
          "Landing page de cadastro white-label por restaurante",
          "Card Builder: editor visual com preview real",
          "Sistema de ranks com cores dinâmicas no cartão",
        ]
      },
      {
        phase: "FASE 3", title: "Core Business", weeks: "Semanas 5-6", color: S.accent, icon: "⚡",
        desc: "Motor de pontos, vendas e resgates — o coração do sistema.",
        tasks: [
          "Painel do gerente: busca + validação + registro de vendas",
          "Motor de pontuação: cashback / desconto % / produto",
          "Tela de confirmação com dupla validação",
          "Sistema de resgates e débito de pontos",
          "Atualização automática do cartão via push (APNs/FCM)",
          "Evolução automática de rank com mudança de cor do card",
        ]
      },
      {
        phase: "FASE 4", title: "Dashboard & CRM", weeks: "Semanas 7-8", color: S.purple, icon: "📊",
        desc: "Dashboard completo do proprietário e ferramentas de comunicação.",
        tasks: [
          "Dashboard analytics: KPIs, gráficos de visitas, distribuição de ranks",
          "Notificações via atualização do cartão",
          "Segmentação de clientes (por rank, visitas, inatividade)",
          "Exportação de relatórios CSV/PDF",
          "Widget embed para o site do restaurante",
          "Gestão de gerentes e logs de auditoria",
        ]
      },
      {
        phase: "FASE 5", title: "Polish & Lançamento", weeks: "Semanas 9-10", color: S.red, icon: "🚀",
        desc: "Polimento, testes e go-live.",
        tasks: [
          "Wizard de onboarding self-service (< 15 min)",
          "Templates prontos de programas de fidelidade",
          "Testes E2E, segurança e load testing",
          "Integração Stripe para billing dos restaurantes",
          "Documentação + vídeos tutoriais",
          "Go-live com restaurante piloto",
        ]
      },
    ].map((phase) => (
      <Card key={phase.phase} accent={phase.color} style={{ marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
          <span style={{ fontSize: 22 }}>{phase.icon}</span>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Pill color={phase.color}>{phase.phase}</Pill>
              <span style={{ fontSize: 15, fontWeight: 800, color: S.text }}>{phase.title}</span>
            </div>
            <div style={{ fontSize: 11, color: S.muted, marginTop: 4 }}>{phase.desc}</div>
          </div>
          <div style={{ fontSize: 12, color: phase.color, fontWeight: 700, whiteSpace: "nowrap" }}>{phase.weeks}</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 6 }}>
          {phase.tasks.map((task, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 0" }}>
              <div style={{ width: 18, height: 18, borderRadius: 4, background: `${phase.color}12`, border: `1px solid ${phase.color}30`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <div style={{ width: 6, height: 6, borderRadius: 2, background: `${phase.color}60` }} />
              </div>
              <span style={{ fontSize: 12, color: S.muted }}>{task}</span>
            </div>
          ))}
        </div>
      </Card>
    ))}
  </div>
);

const SlideProximosPassos = () => (
  <div>
    <SectionTitle icon="✅" title="Próximos Passos"
      sub="O que precisamos definir antes de começar a codar." />
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginBottom: 24 }}>
      <Card accent={S.red}>
        <div style={{ fontSize: 14, fontWeight: 800, color: S.red, marginBottom: 12 }}>🔴 Decisões Urgentes</div>
        {[
          "Comprar Apple Developer Account ($99/ano)",
          "Definir modelo de precificação para restaurantes",
          "Definir restaurante piloto para primeiro teste",
          "Registrar domínio (revisit.com.br?)",
        ].map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: S.red, flexShrink: 0 }} />
            <span style={{ fontSize: 12, color: S.text }}>{item}</span>
          </div>
        ))}
      </Card>
      <Card accent={S.yellow}>
        <div style={{ fontSize: 14, fontWeight: 800, color: S.yellow, marginBottom: 12 }}>🟡 Definições de Produto</div>
        {[
          "Pontos expiram? Se sim, após quanto tempo?",
          "Limite máximo de ranks por restaurante?",
          "Canal de suporte: chat, email, WhatsApp?",
          "Termos de uso e política de privacidade (LGPD)",
        ].map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: S.yellow, flexShrink: 0 }} />
            <span style={{ fontSize: 12, color: S.text }}>{item}</span>
          </div>
        ))}
      </Card>
      <Card accent={S.green}>
        <div style={{ fontSize: 14, fontWeight: 800, color: S.green, marginBottom: 12 }}>🟢 Primeiro Sprint</div>
        {[
          "Setup do monorepo + deploy na Vercel",
          "Schema do banco + autenticação",
          "Primeiro protótipo de geração de pass",
          "Landing page do Revisit (site institucional)",
        ].map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: S.green, flexShrink: 0 }} />
            <span style={{ fontSize: 12, color: S.text }}>{item}</span>
          </div>
        ))}
      </Card>
    </div>
    <Card style={{ textAlign: "center", padding: 32 }}>
      <div style={{ fontSize: 40, marginBottom: 16 }}>🚀</div>
      <div style={{ fontSize: 20, fontWeight: 900, color: S.text, marginBottom: 8 }}>Pronto para começar?</div>
      <div style={{ fontSize: 14, color: S.muted, lineHeight: 1.7, maxWidth: 500, margin: "0 auto" }}>
        Com as decisões acima tomadas, podemos iniciar o desenvolvimento
        imediatamente. Estimativa total: <b style={{ color: S.accent }}>10 semanas</b> da fundação ao go-live com restaurante piloto.
      </div>
    </Card>
  </div>
);

const slideComponents = [
  SlideCapa, SlideProblema, SlideSolucao, SlideComoFunciona,
  SlideJornadaCliente, SlideJornadaGerente, SlideJornadaProprietario,
  SlideArquitetura, SlideSeguranca, SlideRiscos, SlideCardBuilder,
  SlideEstrutura, SlideRoadmap, SlideProximosPassos,
];

export default function RevisitPresentation() {
  const [slide, setSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const SlideComponent = slideComponents[slide];

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") setSlide((s) => Math.min(s + 1, SLIDES.length - 1));
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") setSlide((s) => Math.max(s - 1, 0));
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div style={{ background: S.bg, minHeight: "100vh", fontFamily: "'Plus Jakarta Sans', sans-serif", color: S.text }}>
      <style>{fonts}</style>

      {/* Top Nav */}
      <div style={{
        position: "sticky", top: 0, zIndex: 100,
        background: `${S.bg}ee`, backdropFilter: "blur(12px)",
        borderBottom: `1px solid ${S.border}`,
        padding: "10px 20px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 7,
            background: `linear-gradient(135deg, ${S.accent}, ${S.red})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 14, fontWeight: 900, color: "#fff",
          }}>R</div>
          <span style={{ fontSize: 14, fontWeight: 800, letterSpacing: 2, color: S.accent }}>REVISIT</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 12, color: S.muted, fontWeight: 600 }}>
            {slide + 1} / {SLIDES.length}
          </span>
          <div style={{ width: 120, height: 3, borderRadius: 2, background: S.border, overflow: "hidden" }}>
            <div style={{ width: `${((slide + 1) / SLIDES.length) * 100}%`, height: "100%", background: S.accent, borderRadius: 2, transition: "width 0.3s" }} />
          </div>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "none", border: `1px solid ${S.border}`, borderRadius: 8,
            color: S.muted, cursor: "pointer", padding: "6px 12px", fontSize: 12, fontWeight: 600,
            fontFamily: "inherit",
          }}
        >
          ☰ Slides
        </button>
      </div>

      {/* Slide Menu Overlay */}
      {menuOpen && (
        <div style={{
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0, zIndex: 200,
          background: `${S.bg}f5`, backdropFilter: "blur(20px)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <div style={{ maxWidth: 400, width: "100%", padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <span style={{ fontSize: 16, fontWeight: 800, color: S.text }}>Slides</span>
              <button onClick={() => setMenuOpen(false)} style={{ background: "none", border: "none", color: S.muted, cursor: "pointer", fontSize: 20, fontFamily: "inherit" }}>✕</button>
            </div>
            {SLIDES.map((name, i) => (
              <button
                key={i}
                onClick={() => { setSlide(i); setMenuOpen(false); }}
                style={{
                  display: "flex", alignItems: "center", gap: 12, width: "100%",
                  padding: "10px 14px", marginBottom: 4, borderRadius: 8, border: "none",
                  background: slide === i ? `${S.accent}15` : "transparent",
                  cursor: "pointer", textAlign: "left", fontFamily: "inherit",
                  transition: "background 0.15s",
                }}
              >
                <span style={{
                  width: 26, height: 26, borderRadius: 6, flexShrink: 0,
                  background: slide === i ? S.accent : S.border,
                  color: slide === i ? "#fff" : S.muted,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 700,
                }}>{i + 1}</span>
                <span style={{ fontSize: 13, fontWeight: slide === i ? 700 : 500, color: slide === i ? S.text : S.muted }}>{name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Slide Content */}
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "28px 20px 100px" }}>
        <SlideComponent />
      </div>

      {/* Bottom Nav */}
      <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100,
        background: `${S.bg}ee`, backdropFilter: "blur(12px)",
        borderTop: `1px solid ${S.border}`,
        padding: "12px 20px",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
      }}>
        <button
          onClick={() => setSlide(Math.max(0, slide - 1))}
          disabled={slide === 0}
          style={{
            padding: "8px 20px", borderRadius: 8, border: `1px solid ${S.border}`,
            background: slide === 0 ? "transparent" : S.card,
            color: slide === 0 ? S.border : S.text,
            cursor: slide === 0 ? "default" : "pointer",
            fontSize: 13, fontWeight: 600, fontFamily: "inherit",
          }}
        >← Anterior</button>

        <span style={{ fontSize: 12, color: S.muted, fontWeight: 600, minWidth: 80, textAlign: "center" }}>
          {SLIDES[slide]}
        </span>

        <button
          onClick={() => setSlide(Math.min(SLIDES.length - 1, slide + 1))}
          disabled={slide === SLIDES.length - 1}
          style={{
            padding: "8px 20px", borderRadius: 8, border: "none",
            background: slide === SLIDES.length - 1 ? S.border : `linear-gradient(135deg, ${S.accent}, ${S.red})`,
            color: "#fff",
            cursor: slide === SLIDES.length - 1 ? "default" : "pointer",
            fontSize: 13, fontWeight: 600, fontFamily: "inherit",
          }}
        >Próximo →</button>
      </div>
    </div>
  );
}
