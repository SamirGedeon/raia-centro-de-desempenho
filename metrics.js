// Fonte: ArthurMonsores001/Sistema_Atleta, src/lib/calculos.ts
const Metrics=(()=>{
             
            
           
                 
            
        
           
        
             
               
          
        
            
         
       
                 

const DOBRAS                                   = [
  { chave: 'peitoral', nome: 'Peitoral' },
  { chave: 'axilar', nome: 'Axilar média' },
  { chave: 'triceps', nome: 'Tríceps' },
  { chave: 'subescapular', nome: 'Subescapular' },
  { chave: 'abdominal', nome: 'Abdominal' },
  { chave: 'suprailiaca', nome: 'Suprailíaca' },
  { chave: 'coxa', nome: 'Coxa' },
]

const CIRCUNFERENCIAS                                            = [
  { chave: 'bracoRelaxado', nome: 'Braço relaxado' },
  { chave: 'bracoContraido', nome: 'Braço contraído' },
  { chave: 'torax', nome: 'Tórax' },
  { chave: 'coxaDireita', nome: 'Coxa direita' },
  { chave: 'coxaEsquerda', nome: 'Coxa esquerda' },
  { chave: 'panturrilhaDireita', nome: 'Panturrilha direita' },
  { chave: 'panturrilhaEsquerda', nome: 'Panturrilha esquerda' },
]

function diferenca(a         , b         )                {
  return a && b ? Math.abs(a - b) : null
}

const ML_POR_KG = 35
const REPOSICAO_POR_KG = 1500

                               
              
                   
               
 

function sugestaoAgua(peso               , ultimaSessao                                           )                      {
  if (!peso) return null
  const perdido = ultimaSessao?.pesoAntes && ultimaSessao.pesoDepois != null ? ultimaSessao.pesoAntes - ultimaSessao.pesoDepois : 0
  const base = Math.round(peso * ML_POR_KG)
  const reposicao = Math.round(Math.max(0, perdido) * REPOSICAO_POR_KG)
  return { base, reposicao, total: base + reposicao }
}

function virgula(n        , casas        )         {
  return n.toFixed(casas).replace('.', ',')
}

function idadeEm(nascimento        , data        )         {
  const [na, nm, nd] = nascimento.split('-').map(Number)
  const [da, dm, dd] = data.split('-').map(Number)
  let idade = da - na
  if (dm < nm || (dm === nm && dd < nd)) idade--
  return idade
}

function dobrasDoProtocolo(protocolo           , sexo      )          {
  if (protocolo === 'faulkner') return ['triceps', 'subescapular', 'suprailiaca', 'abdominal']
  if (protocolo === 'pollock3') return sexo === 'M' ? ['peitoral', 'abdominal', 'coxa'] : ['triceps', 'suprailiaca', 'coxa']
  return DOBRAS.map((d) => d.chave)
}

function somaDobras(dobras                                , protocolo           , sexo      )                {
  let soma = 0
  for (const chave of dobrasDoProtocolo(protocolo, sexo)) {
    const v = dobras[chave]
    if (v == null || !(v > 0)) return null
    soma += v
  }
  return soma
}

function densidadeCorporal(protocolo                         , sexo      , s        , idade        )         {
  if (protocolo === 'pollock3') {
    return sexo === 'M'
      ? 1.10938 - 0.0008267 * s + 0.0000016 * s * s - 0.0002574 * idade
      : 1.0994921 - 0.0009929 * s + 0.0000023 * s * s - 0.0001392 * idade
  }
  return sexo === 'M'
    ? 1.112 - 0.00043499 * s + 0.00000055 * s * s - 0.00028826 * idade
    : 1.097 - 0.00046971 * s + 0.00000056 * s * s - 0.00012828 * idade
}

function percentualGordura(protocolo           , densidade           , sexo      , s        , idade        )         {
  if (protocolo === 'faulkner') return 0.153 * s + 5.783
  const d = densidadeCorporal(protocolo, sexo, s, idade)
  return densidade === 'siri' ? 495 / d - 450 : (4.57 / d - 4.142) * 100
}

function imc(peso        , alturaCm        )         {
  const m = alturaCm / 100
  return peso / (m * m)
}

function classificaIMC(v        )         {
  if (v < 18.5) return 'Abaixo do peso'
  if (v < 25) return 'Adequado'
  if (v < 30) return 'Sobrepeso'
  return 'Obesidade'
}

                    
              
                
               
            
                           
 

function tmb(eq            , d          )                {
  if (eq === 'cunningham') return d.massaMagra == null ? null : 500 + 22 * d.massaMagra
  if (eq === 'mifflin') return 10 * d.peso + 6.25 * d.altura - 5 * d.idade + (d.sexo === 'M' ? 5 : -161)
  return d.sexo === 'M'
    ? 66.47 + 13.75 * d.peso + 5.003 * d.altura - 6.755 * d.idade
    : 655.1 + 9.563 * d.peso + 1.85 * d.altura - 4.676 * d.idade
}

                            
               
                     
                        
             
                   
                           
                           
                    
                                         
                    
                    
 

function resultadoAvaliacao(av           , j                                      )            {
  const idade = idadeEm(j.nascimento, av.data)
  const soma = somaDobras(av.dobras, av.protocolo, j.sexo)
  const gordura = soma == null ? null : percentualGordura(av.protocolo, av.densidade, j.sexo, soma, idade)
  const massaGorda = gordura == null ? null : (av.peso * gordura) / 100
  const massaMagra = massaGorda == null ? null : av.peso - massaGorda
  const dados = { peso: av.peso, altura: av.altura, idade, sexo: j.sexo, massaMagra }
  const tmbs = {
    cunningham: tmb('cunningham', dados),
    mifflin: tmb('mifflin', dados),
    hb: tmb('hb', dados),
  }
  const escolhida = tmbs[av.tmb]
  const valorImc = imc(av.peso, av.altura)
  return {
    idade,
    soma,
    gordura,
    imc: valorImc,
    classeImc: classificaIMC(valorImc),
    massaGorda,
    massaMagra,
    rcq: av.cintura && av.quadril ? av.cintura / av.quadril : null,
    tmbs,
    tmb: escolhida,
    get: escolhida == null ? null : escolhida * av.fatorAtividade,
  }
}

function ultimaAvaliacao(j                             )                        {
  return [...j.avaliacoes].sort((a, b) => a.data.localeCompare(b.data)).at(-1)
}

function cargaSessao(s                                 )         {
  return s.minutos * s.pse
}

function diasEntre(de        , ate        )         {
  return Math.round((Date.parse(ate + 'T00:00:00Z') - Date.parse(de + 'T00:00:00Z')) / 86400000)
}

function ordenarSessoes(sessoes          )           {
  return [...sessoes].sort((a, b) => a.data.localeCompare(b.data))
}

                         
               
                 
                      
 

function cargas(sessoes          , referencia         )         {
  if (sessoes.length === 0) return { aguda: 0, cronica: 0, razao: null }
  const ref = referencia ?? ordenarSessoes(sessoes).at(-1) .data
  let aguda = 0
  let total = 0
  for (const s of sessoes) {
    const d = diasEntre(s.data, ref)
    if (d < 0) continue
    if (d < 7) aguda += cargaSessao(s)
    if (d < 28) total += cargaSessao(s)
  }
  const cronica = total / 4
  return { aguda, cronica, razao: cronica > 0 ? aguda / cronica : null }
}

function faixaRazao(r               )                                  {
  if (r == null) return { nivel: 'sem', texto: 'sem dados' }
  if (r < 0.8) return { nivel: 'atencao', texto: 'abaixo do habitual' }
  if (r <= 1.3) return { nivel: 'ok', texto: 'adequada' }
  if (r <= 1.5) return { nivel: 'atencao', texto: 'atenção' }
  return { nivel: 'risco', texto: 'risco elevado' }
}

function bemEstarTotal(b          )         {
  return b.fadiga + b.sono + b.dor + b.estresse + b.humor
}

function faixaBemEstar(total               )                                  {
  if (total == null) return { nivel: 'sem', texto: 'sem dados' }
  if (total >= 19) return { nivel: 'ok', texto: 'bom' }
  if (total >= 14) return { nivel: 'atencao', texto: 'atenção' }
  return { nivel: 'risco', texto: 'risco' }
}

function perdaPeso(s                                          )                {
  if (!s.pesoAntes || s.pesoDepois == null) return null
  return ((s.pesoAntes - s.pesoDepois) / s.pesoAntes) * 100
}

                                               
              
                   
                 
                         
                      
 

function statusJogador(j                          )                {
  const ultima = ordenarSessoes(j.sessoes).at(-1)
  const c = cargas(j.sessoes)
  if (!ultima) return { ...c, nivel: 'sem', motivos: ['nenhuma sessão registrada'], bemEstar: null, perda: null }
  const be = bemEstarTotal(ultima.bemEstar)
  const perda = perdaPeso(ultima)
  const motivos           = []
  let risco = false
  let atencao = false
  if (c.razao != null && c.razao > 1.5) {
    risco = true
    motivos.push(`razão aguda:crônica ${virgula(c.razao, 2)}`)
  } else if (c.razao != null && (c.razao > 1.3 || c.razao < 0.8)) {
    atencao = true
    motivos.push(`razão aguda:crônica ${virgula(c.razao, 2)}`)
  }
  if (be < 14) risco = true
  else if (be < 19) atencao = true
  if (be < 19) motivos.push(`bem-estar ${be} de 25`)
  if (perda != null && perda > 2) {
    atencao = true
    motivos.push(`perda de peso de ${virgula(perda, 1)}% na sessão`)
  }
  return { ...c, nivel: risco ? 'risco' : atencao ? 'atencao' : 'ok', motivos, ultima, bemEstar: be, perda }
}

function carboRecomendado(dia          )                   {
  return dia === 'jogo' ? [6, 8] : [3, 8]
}

                         
              
           
           
           
 

function totaisItens(itens                )         {
  return itens.reduce((t, i) => ({ kcal: t.kcal + i.kcal, p: t.p + i.p, c: t.c + i.c, g: t.g + i.g }), {
    kcal: 0,
    p: 0,
    c: 0,
    g: 0,
  })
}

function totaisDieta(d       )         {
  return totaisItens(d.refeicoes.flatMap((r) => r.itens))
}

                             
              
                
                    
             
                     
                     
 

function analiseMacros(d       , peso               )                                          {
  const total = totaisDieta(d)
  const kcalMacros = total.p * 4 + total.c * 4 + total.g * 9
  const [min, max] = carboRecomendado(d.dia)
  const linha = (nome        , gramas        , fator        ) => ({
    nome,
    gramas,
    gkg: peso ? gramas / peso : null,
    pct: kcalMacros ? ((gramas * fator) / kcalMacros) * 100 : 0,
  })
  const carbo = linha('Carboidrato', total.c, 4)
  const nivelCarbo        =
    carbo.gkg == null ? 'sem' : carbo.gkg < min ? 'risco' : carbo.gkg > max ? 'atencao' : 'ok'
  const faixaG = peso ? ` (${Math.round(min * peso)} a ${Math.round(max * peso)} g)` : ''
  return {
    total,
    linhas: [
      { ...linha('Proteína', total.p, 4), recomendado: 'Definido pelo profissional', nivel: null },
      { ...carbo, recomendado: `${min} a ${max} g/kg${faixaG}`, nivel: nivelCarbo },
      { ...linha('Gordura', total.g, 9), recomendado: 'Definido pelo profissional', nivel: null },
    ],
  }
}


return {DOBRAS,CIRCUNFERENCIAS,diferenca,ML_POR_KG,REPOSICAO_POR_KG,sugestaoAgua,idadeEm,dobrasDoProtocolo,somaDobras,densidadeCorporal,percentualGordura,imc,classificaIMC,tmb,resultadoAvaliacao,ultimaAvaliacao,cargaSessao,ordenarSessoes,cargas,faixaRazao,bemEstarTotal,faixaBemEstar,perdaPeso,statusJogador,carboRecomendado,totaisItens,totaisDieta,analiseMacros};})();