import { useEffect, useState } from 'react'
import { ATOS, ELENCO, FOTOS, PERGUNTAS, WA } from './data/cardapio.js'

const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`
const WA_ICON = (
  <svg viewBox="0 0 32 32" width="28" height="28" fill="#fff" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.4 7L4.6 29l7.3-1.9c1.3.7 2.7 1 4.1 1 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm5.9 16.6c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.2-3.9-.8-3.3-1.3-5.4-4.7-5.6-4.9-.1-.2-1.3-1.8-1.3-3.4s.8-2.4 1.1-2.7c.3-.3.6-.4.9-.4h.6c.2 0 .5-.1.7.6l1 2.4c.1.2.1.4 0 .6l-.4.6-.5.5c-.1.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.4 1.1c.3.2.5.3.6.4 0 .1 0 .7-.3 1.5z"/></svg>
)

export default function App() {
  const [ato, setAto] = useState(ATOS[1])
  const [prato, setPrato] = useState('')
  const [foto, setFoto] = useState(null)
  const [faq, setFaq] = useState(0)
  const [form, setForm] = useState({ nome: '', data: '', sessao: '19h', pessoas: '2', obs: '' })
  const [erro, setErro] = useState('')

  useEffect(() => {
    const f = (e) => {
      if (e.key === 'Escape') setFoto(null)
      if (foto !== null && e.key === 'ArrowRight') setFoto((foto + 1) % FOTOS.length)
      if (foto !== null && e.key === 'ArrowLeft') setFoto((foto + FOTOS.length - 1) % FOTOS.length)
    }
    window.addEventListener('keydown', f)
    return () => window.removeEventListener('keydown', f)
  }, [foto])

  const enviar = (e) => {
    e.preventDefault()
    if (!form.nome.trim() || !form.data) { setErro('Preencha nome e data para a gente acender a sua vela.'); return }
    setErro('')
    const [a, m, d] = form.data.split('-')
    const texto = `Olá, Créditos Finais! Quero reservar uma mesa.\nNome: ${form.nome}\nData: ${d}/${m}/${a}\nSessão: ${form.sessao}\nPessoas: ${form.pessoas}${prato ? `\nPrato que quero provar: ${prato}` : ''}${form.obs ? `\nObservações: ${form.obs}` : ''}`
    window.open(wa(texto), '_blank')
  }

  return (
    <div className="poster">
      <header className="topo">
        <span>Barreirinhas · MA</span>
        <nav aria-label="Seções">
          <a href="#casa">A casa</a><a href="#cardapio">Cardápio</a><a href="#cenas">Cenas</a><a href="#perguntas">Perguntas</a>
        </nav>
        <a className="topo-cta" href="#reservar">Reservar mesa</a>
      </header>

      <section className="cartaz">
        <img className="cartaz-foto" src="images/mesa-vela.webp" alt="Mesa posta à luz de vela âmbar em salão escuro com persianas" />
        <div className="cartaz-veu" />
        <p className="apresenta">Um restaurante em três atos · apresenta</p>
        <h1>Créditos<br />Finais</h1>
        <p className="tagline">Quando a luz apaga, o jantar começa.</p>
        <p className="sinopse">Salão escuro, uma vela por mesa e um cardápio curto que muda com o peixe do dia. Sem pressa, sem luz branca, sem barulho — só a cena e quem está nela com você.</p>
        <div className="cartaz-acoes">
          <a className="botao" href="#reservar">Reservar mesa</a>
          <a className="botao fantasma" href="#cardapio">Ver o cardápio</a>
        </div>
        <p className="creditos">
          <span>com</span> o peixe do rio <span>·</span> a brasa lenta <span>·</span> o chocolate do fim{' '}
          <span>direção</span> cozinha aberta <span>fotografia</span> uma vela por mesa{' '}
          <span>sessões</span> 19h e 21h30 <span>valor</span> sob consulta
        </p>
      </section>

      <div className="fita" aria-hidden="true" />

      <section id="casa" className="capitulo">
        <p className="ato-rotulo">Capítulo um</p>
        <h2>A casa</h2>
        <div className="casa-grade">
          <figure>
            <img src="images/salao.webp" alt="Salão escuro com mesas redondas e velas âmbar acesas" loading="lazy" />
            <figcaption>O salão, minutos antes da primeira sessão.</figcaption>
          </figure>
          <div>
            <p className="lead">O Créditos Finais nasceu de uma ideia simples: o melhor do filme é quando ninguém quer levantar da cadeira.</p>
            <p>Aqui o jantar tem começo, meio e fim. Você entra, a luz já está baixa, a vela da sua mesa está acesa e o cardápio da noite está escrito à mão. A cozinha trabalha no fundo do salão, à vista de quem quiser assistir — e o resto é conversa.</p>
            <dl className="elenco">
              {ELENCO.map(([papel, nome]) => (
                <div key={papel}><dt>{papel}</dt><dd>{nome}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="cardapio" className="capitulo">
        <p className="ato-rotulo">Capítulo dois</p>
        <h2>Cardápio em três atos</h2>
        <p className="lead">Toque num prato para marcá-lo na sua reserva. Valores sob consulta — a faixa da noite vai no WhatsApp, sem compromisso.</p>
        <div className="atos" role="tablist" aria-label="Atos do cardápio">
          {ATOS.map((a) => (
            <button key={a.id} role="tab" aria-selected={ato.id === a.id} className={ato.id === a.id ? 'ato-tab ativa' : 'ato-tab'} onClick={() => setAto(a)}>
              <small>{a.numero}</small>{a.titulo}
            </button>
          ))}
        </div>
        <p className="cena">{ato.cena}</p>
        <ul className="pratos">
          {ato.pratos.map((p) => (
            <li key={p.nome}>
              <button className={prato === p.nome ? 'prato escolhido' : 'prato'} onClick={() => setPrato(prato === p.nome ? '' : p.nome)} aria-pressed={prato === p.nome}>
                <span className="prato-nome">{p.nome}</span>
                <span className="pontos" aria-hidden="true" />
                <span className="prato-marca">{prato === p.nome ? 'na sua reserva' : 'sob consulta'}</span>
                <span className="prato-desc">{p.desc}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section id="cenas" className="capitulo">
        <p className="ato-rotulo">Capítulo três</p>
        <h2>Cenas da casa</h2>
        <div className="quadros">
          {FOTOS.map((f, i) => (
            <figure key={f.src} className={i % 2 ? 'quadro deslocado' : 'quadro'}>
              <button onClick={() => setFoto(i)} aria-label={`Ampliar: ${f.legenda}`}>
                <img src={f.src} alt={f.alt} loading="lazy" />
              </button>
              <figcaption>{f.legenda}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="capitulo">
        <p className="ato-rotulo">Capítulo quatro</p>
        <h2>Como reservar</h2>
        <ol className="passos">
          <li><strong>Escolha a sessão</strong><span>19h para jantar cedo e passear depois; 21h30 para a noite longa. Terça a sábado.</span></li>
          <li><strong>Chame no WhatsApp</strong><span>Nome, data e quantas pessoas. Confirmamos na hora e passamos a faixa de valores da noite.</span></li>
          <li><strong>Chegue e sente</strong><span>Sua mesa já está posta, vela acesa. O resto é com a cozinha — e com a sua companhia.</span></li>
        </ol>
        <a className="botao" href="#reservar">Reservar agora</a>
      </section>

      <section id="perguntas" className="capitulo">
        <p className="ato-rotulo">Capítulo cinco</p>
        <h2>Perguntas da plateia</h2>
        <div className="faq">
          {PERGUNTAS.map(([q, r], i) => (
            <div key={q} className="faq-item">
              <button aria-expanded={faq === i} onClick={() => setFaq(faq === i ? -1 : i)}>{q}<span>{faq === i ? '—' : '+'}</span></button>
              {faq === i && <p>{r}</p>}
            </div>
          ))}
        </div>
      </section>

      <section id="reservar" className="capitulo reserva">
        <p className="ato-rotulo">Cena final</p>
        <h2>Reserve a sua mesa</h2>
        <p className="lead">Preencha e enviamos tudo montado para o nosso WhatsApp <strong>(98) 97001-2213</strong>.</p>
        {prato && <p className="resumo">Prato marcado: <strong>{prato}</strong> <button type="button" onClick={() => setPrato('')}>tirar</button></p>}
        <form onSubmit={enviar} noValidate>
          <label>Seu nome<input value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} placeholder="Como chamamos na porta" /></label>
          <label>Data<input type="date" value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} /></label>
          <label>Sessão
            <select value={form.sessao} onChange={(e) => setForm({ ...form, sessao: e.target.value })}>
              <option>19h</option><option>21h30</option>
            </select>
          </label>
          <label>Pessoas
            <select value={form.pessoas} onChange={(e) => setForm({ ...form, pessoas: e.target.value })}>
              {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}
              <option value="7 ou mais">7 ou mais</option>
            </select>
          </label>
          <label className="larga">Observações (aniversário, restrição, mesa do canto…)<textarea rows="3" value={form.obs} onChange={(e) => setForm({ ...form, obs: e.target.value })} /></label>
          {erro && <p className="erro" role="alert">{erro}</p>}
          <button className="botao" type="submit">Enviar pelo WhatsApp</button>
        </form>
      </section>

      <footer>
        <p className="fim">Fim</p>
        <p>Créditos Finais · restaurante fictício em Barreirinhas/MA · sessões às 19h e 21h30, terça a sábado</p>
        <p>Reservas: <a href={wa('Olá, Créditos Finais! Quero reservar uma mesa.')} target="_blank" rel="noreferrer">(98) 97001-2213</a> · valor sob consulta</p>
        <p className="creditos">nenhum prato foi apressado na produção deste jantar</p>
      </footer>

      <a className="bolinha" href={wa('Olá, Créditos Finais! Quero reservar uma mesa.')} target="_blank" rel="noreferrer" aria-label="Reservar pelo WhatsApp (98) 97001-2213">{WA_ICON}</a>

      {foto !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={FOTOS[foto].legenda} onClick={() => setFoto(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={FOTOS[foto].src} alt={FOTOS[foto].alt} />
            <figcaption>{FOTOS[foto].legenda}</figcaption>
          </figure>
          <button className="lb-fechar" onClick={() => setFoto(null)} aria-label="Fechar">×</button>
          <button className="lb-ant" onClick={(e) => { e.stopPropagation(); setFoto((foto + FOTOS.length - 1) % FOTOS.length) }} aria-label="Foto anterior">‹</button>
          <button className="lb-prox" onClick={(e) => { e.stopPropagation(); setFoto((foto + 1) % FOTOS.length) }} aria-label="Próxima foto">›</button>
        </div>
      )}
    </div>
  )
}
