import { config, maisTaxa } from './config'

export const situacoes = [
  { t: 'O material está espalhado.', d: 'Uma folha no celular, outra na pasta da faculdade, outra em um link que não abre mais. Na hora da aula, falta justamente a que você queria.' },
  { t: 'Cada encontro começa em branco.', d: 'Você sabe o que a criança precisa aprender, mas monta o passo a passo de novo toda semana: como começar, o que explicar, quanto tempo dedicar.' },
  { t: 'O registro fica para depois.', d: 'Presença, pagamento, avanços, conversa com a família. Sem um lugar certo para anotar, os detalhes se perdem entre um aluno e outro.' },
]
export const rota = [
  { n: 'Reconhecer', i: 'lupa', d: 'Observe o que a criança já faz e do que ela precisa agora.', u: 'Entrevista com a família e ficha de observação' },
  { n: 'Organizar', i: 'caderno', d: 'Escolha o roteiro que combina com esse momento.', u: '40 roteiros e planejamento semanal' },
  { n: 'Trabalhar', i: 'lapis', d: 'Aplique as atividades com conversa, jogo e registro.', u: '300 atividades em cinco áreas' },
  { n: 'Acompanhar', i: 'estrela', d: 'Anote o percurso e decida o próximo passo.', u: 'Ficha individual e relatório mensal' },
]
export const modulos = [
  { id: 1, q: '80', t: 'Alfabetização', s: 'atividades', d: 'Vogais e alfabeto, consciência fonológica, famílias silábicas, formação de palavras e associação com imagens.', c: 'Letras, sons, sílabas e palavras.', bg: 'bg-salvia text-petroleo', col: 'md:col-span-6' },
  { id: 2, q: '90', t: 'Matemática', s: 'atividades', d: 'Números e quantidades, quatro operações, sequências e problemas com situações do dia a dia.', c: 'Números, operações e problemas do dia a dia.', bg: 'bg-petroleo text-creme', col: 'md:col-span-6' },
  { id: 3, q: '60', t: 'Leitura e interpretação', s: 'atividades', d: 'Textos infantis originais, perguntas de compreensão, vocabulário e histórias.', c: 'Textos originais, perguntas e vocabulário.', bg: 'bg-sol text-petroleo', col: 'md:col-span-4' },
  { id: 4, q: '50', t: 'Português e escrita', s: 'atividades', d: 'Ortografia, frases, pontuação, produção de textos e escrita orientada.', c: 'Ortografia, pontuação e produção de textos.', bg: 'bg-esmeralda text-creme', col: 'md:col-span-4' },
  { id: 5, q: '20', t: 'Raciocínio e atenção', s: 'atividades', d: 'Labirintos, sequências, desafios lógicos e jogos de observação.', c: 'Labirintos, desafios e observação.', bg: 'bg-petroleo text-creme', col: 'md:col-span-4' },
  { id: 6, q: '40', t: 'Roteiros de aula', s: 'encontros de 45 a 60 minutos', d: 'Objetivo, materiais, aquecimento, explicação, atividades já indicadas, encerramento e registro.', c: 'Do aquecimento ao registro, com as atividades já indicadas.', bg: 'bg-salvia text-petroleo', col: 'md:col-span-6' },
  { id: 7, q: 'Kit', t: 'Organização profissional', s: 'fichas em PDF, Word e Excel', d: 'Cadastro, agenda, presença, acompanhamento, relatório mensal, pagamentos e mensagens para a família.', c: 'Agenda, presença, relatórios e pagamentos.', bg: 'bg-sol text-petroleo', col: 'md:col-span-6' },
]
export type Tipo = 'Exercícios' | 'Roteiros' | 'Fichas'
export const amostras: { a: string; t: string; g: Tipo }[] = [
  { a: 'A57', t: 'Alfabetização: CH, LH e NH', g: 'Exercícios' },
  { a: 'B62', t: 'Matemática: figuras que crescem', g: 'Exercícios' },
  { a: 'C06', t: 'Leitura: Cantiga da lagoa', g: 'Exercícios' },
  { a: 'E17', t: 'Atenção: sete diferenças', g: 'Exercícios' },
  { a: 'D32', t: 'Escrita: legendas divertidas', g: 'Exercícios' },
  { a: 'A69', t: 'Alfabetização: jogo da memória', g: 'Exercícios' },
  { a: 'B80', t: 'Matemática: que horas são?', g: 'Exercícios' },
  { a: 'C56', t: 'Leitura: a mesma história, dois lados', g: 'Exercícios' },
  { a: 'E03', t: 'Raciocínio: o labirinto das letras', g: 'Exercícios' },
  { a: 'A18', t: 'Alfabetização: pares que rimam', g: 'Exercícios' },
  { a: 'R08', t: 'Roteiro 08, primeira página', g: 'Roteiros' },
  { a: 'R08b', t: 'Roteiro 08, segunda página', g: 'Roteiros' },
  { a: 'o_ficha', t: 'Ficha de acompanhamento individual', g: 'Fichas' },
  { a: 'o_rel', t: 'Relatório mensal', g: 'Fichas' },
  { a: 'o_agenda', t: 'Agenda semanal', g: 'Fichas' },
  { a: 'k_ent', t: 'Entrevista com a família', g: 'Fichas' },
]
export const beneficios = [
  { t: 'Menos tempo preparando', d: 'O roteiro já diz quais atividades usar, quanto tempo reservar e o que separar antes.' },
  { t: 'Atendimentos em ordem', d: 'Agenda, presença, pagamentos e planejamento da semana em um só lugar.' },
  { t: 'Variedade de verdade', d: 'São 300 atividades diferentes, em cinco áreas e três níveis de dificuldade.' },
  { t: 'Impressão sem susto', d: 'Páginas A4 em duas versões: colorida e econômica em preto e branco. Imprima só o que for usar.' },
  { t: 'Cada aluno com seu percurso', d: 'Fichas para anotar o que a criança fez sozinha, o que pediu apoio e o que retomar.' },
  { t: 'Apoio para estruturar o serviço', d: 'Modelos de combinados, mensagens, divulgação e uma planilha para calcular seu preço.' },
]
export const passos = [
  { t: 'Acesse os arquivos digitais', d: 'Depois da confirmação do pagamento, você recebe o acesso para baixar o kit no computador.' },
  { t: 'Escolha e imprima os materiais', d: 'Busque no índice por tema, código ou dificuldade e imprima somente as páginas do encontro.' },
  { t: 'Aplique e acompanhe as atividades', d: 'Siga o roteiro, confira pelo gabarito e anote o próximo passo na ficha do aluno.' },
]
export const bonus = [
  { i: 'b1', t: 'Kit de Divulgação', d: '30 modelos editáveis para Instagram e WhatsApp, com sugestões de legenda.' },
  { i: 'b2', t: 'Guia dos Primeiros Alunos', d: 'Ideias de divulgação no bairro, roteiro da conversa inicial e mensagens prontas para adaptar.' },
  { i: 'b3', t: 'Calculadora de Preços', d: 'Planilha com fórmulas para somar custos, definir o valor do atendimento e montar pacotes.' },
  { i: 'b4', t: 'Kit Primeira Aula', d: 'Ficha de entrevista, observação pedagógica inicial e roteiro do primeiro encontro.' },
]
export const faq = [
  { p: 'Para quem é indicado?', r: 'Para professoras, pedagogas, estudantes de pedagogia e educadoras com preparo adequado que atendem, ou querem atender, crianças dos anos iniciais do Ensino Fundamental.' },
  { p: 'Preciso já ter alunos?', r: 'Não. Você pode usar o kit para se preparar antes do primeiro atendimento. O Guia dos Primeiros Alunos e o Kit Primeira Aula foram feitos para esse começo.' },
  { p: 'Como recebo os arquivos?', r: 'Tudo é digital. Depois da confirmação do pagamento, o acesso é enviado para o e-mail usado na compra. O kit vem em um arquivo ZIP, com PDFs, documentos do Word, planilhas e modelos do PowerPoint. Recomendamos baixar pelo computador. Nada é enviado pelos Correios.' },
  { p: 'Preciso imprimir todas as atividades?', r: 'Não. Imprima apenas as páginas do encontro. A versão em preto e branco não tem capa nem fundo colorido, para gastar menos tinta.' },
  { p: 'Posso reutilizar o material?', r: 'Sim. Você pode imprimir quantas vezes precisar para os seus próprios alunos. Não é permitido revender, publicar ou compartilhar os arquivos.' },
  { p: 'Existe mensalidade?', r: `Não. É um pagamento único de ${config.precoTexto}${maisTaxa}.` },
  { p: 'O kit garante renda?', r: 'Não. O kit é um material de apoio. Ele não garante renda, contratação, habilitação profissional ou resultados de aprendizagem. Isso depende da sua formação, da sua região, da procura e do percurso de cada criança.' },
]
