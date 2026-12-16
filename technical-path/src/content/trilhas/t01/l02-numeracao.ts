import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, input, multi, p, single, steps, table, tip, tree, ul, widget } from '../../helpers'

export const t01l02: Lesson = {
  id: 't01-l02',
  trackId: 't01',
  module: 2,
  order: 2,
  title: 'Sistemas de numeração: binário e hexadecimal',
  summary: 'Como o computador representa números e texto. A conversão entre decimal, binário e hexadecimal é a base de IP, máscara, MAC e códigos de erro.',
  durationMin: 40,
  competencies: ['C01'],
  reviewedAt: '2026-12-15',
  sources: [SRC.unicode, SRC.msBugCheck, SRC.comptiaAplus],
  sections: {
    oQueE: [
      p('Um **sistema de numeração posicional** representa números com um conjunto de símbolos (dígitos). O valor de cada dígito depende da **posição** que ele ocupa. A **base** é a quantidade de símbolos disponíveis.'),
      table(
        ['Sistema', 'Base', 'Dígitos', 'Onde aparece em TI'],
        [
          ['Decimal', '10', '0–9', 'Uso humano; endereços IPv4 escritos como 192.168.0.10'],
          ['Binário', '2', '0 e 1', 'Como o hardware realmente armazena e processa; máscaras de sub-rede'],
          ['Hexadecimal', '16', '0–9 e A–F', 'Endereços MAC, IPv6, códigos de erro, endereços de memória, cores'],
        ],
      ),
      p('Para indicar a base, é comum usar prefixos: `0b1010` (binário), `0x1A` (hexadecimal). Em textos técnicos também aparecem sufixos como `1Ah` ou a base subscrita.'),
    ],
    paraQueServe: [
      p('O computador só distingue dois estados elétricos. Por isso tudo vira binário: números, letras, imagens e instruções. O **hexadecimal** existe para humanos: cada dígito hexa corresponde a exatamente **4 bits**, então um byte (8 bits) cabe em 2 dígitos hexa. É uma forma compacta e sem ambiguidade de ler binário.'),
      ul(
        'Calcular sub-redes exige ver a máscara em binário (Trilha 04).',
        'Endereços MAC (`3C:52:82:1F:A0:07`) e IPv6 (`fe80::1`) são escritos em hexa.',
        'Telas azuis e logs mostram códigos como `0x0000007B`.',
      ),
    ],
    comoFunciona: [
      figure('texto-em-bits'),
      p('Em qualquer base, o valor é a soma de **dígito × base^posição**, contando as posições da direita para a esquerda a partir de 0.'),
      code('1011₂ = 1×2³ + 0×2² + 1×2¹ + 1×2⁰ = 8 + 0 + 2 + 1 = 11₁₀\n2F₁₆  = 2×16¹ + 15×16⁰ = 32 + 15 = 47₁₀', 'Valor posicional'),
      p('Experimente: clique nos bits abaixo e observe o valor em decimal e hexadecimal. Os pesos de um byte são 128, 64, 32, 16, 8, 4, 2, 1.'),
      widget('bit-toggler'),
      steps(
        [
          ['Decimal → binário (método dos pesos)', 'Para 200: o maior peso que cabe é 128 (sobra 72). Depois 64 (sobra 8), 32 não cabe, 16 não cabe, 8 cabe (sobra 0). Resultado: 1 1 0 0 1 0 0 0 = 11001000.'],
          ['Binário → hexadecimal', 'Agrupe de 4 em 4 bits a partir da direita: 1100 1000 → C 8 → 0xC8.'],
          ['Hexadecimal → binário', 'Cada dígito vira 4 bits: 0x3F → 0011 1111.'],
        ],
        'Conversões que você vai usar todo dia',
      ),
      p('**Texto também é número.** Cada caractere tem um código. No ASCII (7 bits, 128 caracteres), “A” = 65 = 0x41 e “a” = 97 = 0x61. O **Unicode** amplia isso para praticamente todos os sistemas de escrita, e o **UTF-8** é a codificação mais usada: os caracteres ASCII ocupam 1 byte, e letras acentuadas como “ç” ocupam 2 bytes.'),
    ],
    ondeUsado: [
      ul(
        '**Redes**: máscara 255.255.255.192 = 11111111.11111111.11111111.11000000 (/26).',
        '**Hardware**: o endereço MAC de 48 bits, gravado pelo fabricante, é escrito em 12 dígitos hexa. Os 3 primeiros bytes identificam o fabricante (OUI).',
        '**Windows**: códigos de parada (bug check) aparecem em hexa. Exemplo: 0x0000007B = INACCESSIBLE_BOOT_DEVICE.',
        '**Permissões Linux**: `chmod 755` é octal (base 8). Cada dígito são 3 bits (rwx).',
      ),
    ],
    exemplos: [
      cases(
        ['Tela azul', 'O usuário manda foto de uma tela azul com o código `0x0000007B`. Pesquisando na Bug Check Code Reference da Microsoft, você descobre que é INACCESSIBLE_BOOT_DEVICE: o Windows não conseguiu acessar o disco de inicialização. Isso direciona a investigação para disco, controladora (modo SATA AHCI/RAID) ou driver.'],
        ['Inventário de rede', 'Duas máquinas com MAC iniciado por `00:50:56` aparecem na rede. Esse prefixo (OUI) é registrado para a VMware. São máquinas virtuais, não PCs físicos.'],
        ['Planilha com acento quebrado', '“Ã§Ã£o” no lugar de “ção” é texto UTF-8 lido como se fosse outra codificação (Windows-1252). A solução é abrir o arquivo indicando a codificação correta.'],
      ),
    ],
    demonstracao: [
      p('A **Calculadora do Windows** tem o modo **Programador** (menu ☰ → Programador). Digite um número em DEC e veja HEX, OCT e BIN ao mesmo tempo. Ela é útil para conferir contas, mas você precisa saber fazer as conversões de cabeça: prova, entrevista e sub-redes exigem isso.'),
      p('No PowerShell, as conversões também são diretas:'),
      code('[Convert]::ToString(200, 2)    # 11001000\n[Convert]::ToString(200, 16)   # c8\n[Convert]::ToInt32("11001000", 2)  # 200\n0xC8                            # 200', 'PowerShell — conversão de bases'),
    ],
    problemas: [
      ul(
        'Erro de conversão ao calcular máscara ou sub-rede, levando a IP fora da rede.',
        'Texto com acentuação corrompida por diferença de codificação (UTF-8 × ANSI/Windows-1252).',
        'Confundir a letra O com o zero ou a letra I com o um ao digitar MAC ou chaves em hexa.',
      ),
    ],
    diagnostico: [
      tree('Um valor em hexa/binário “não bate”', [
        ['A conta é de rede (máscara, sub-rede)?', 'Escreva os 32 bits e confira octeto por octeto. Cada octeto vai de 0 a 255.'],
        ['É um código de erro?', 'Pesquise o código completo (com 0x e todos os zeros) na documentação oficial do fabricante.'],
        ['É texto corrompido?', 'Verifique a codificação do arquivo e a do programa que o abre (UTF-8 é o padrão moderno).'],
      ]),
    ],
    erros: [
      dont('Ler binário da esquerda com peso 1', 'O bit de menor peso (2⁰) é o da **direita**.'),
      dont('Esquecer zeros à esquerda', 'Em octetos e máscaras, escreva sempre 8 bits: 5 = 00000101.'),
      dont('Achar que hexa é “outro tipo de dado”', 'É só outra forma de escrever o mesmo número. 0xFF e 255 são idênticos.'),
    ],
    dicas: [
      tip('Decore os pesos de um octeto', '128 · 64 · 32 · 16 · 8 · 4 · 2 · 1. E os valores de máscara: 128, 192, 224, 240, 248, 252, 254, 255. Isso acelera muito as sub-redes.'),
      tip('Hexa ↔ binário sem decimal', 'Memorize os 16 grupos de 4 bits (0=0000 … F=1111). Converter hexa ↔ binário dígito a dígito é mais rápido que passar pelo decimal.'),
    ],
  },
  practice: [
    input({ id: 'l02-p1', prompt: 'Converta 13 (decimal) para binário (4 bits).', competency: 'C01', explanation: '13 = 8 + 4 + 1 → 1101.', ref: 'comoFunciona' }, ['1101'], 'ex.: 0101'),
    input({ id: 'l02-p2', prompt: 'Quanto vale 0x1F em decimal?', competency: 'C01', explanation: '1×16 + 15 = 31.', ref: 'comoFunciona' }, ['31']),
    single({ id: 'l02-p3', prompt: 'Quantos bits cada dígito hexadecimal representa?', competency: 'C01', explanation: '16 = 2⁴, então cada dígito hexa equivale a 4 bits.', ref: 'paraQueServe' }, ['2', '4', '8', '16'], 1),
  ],
  bank: [
    input({ id: 'l02-q1', prompt: 'Converta 200 (decimal) para binário (8 bits).', competency: 'C01', explanation: '128 + 64 + 8 = 200 → 11001000.', ref: 'comoFunciona' }, ['11001000']),
    input({ id: 'l02-q2', prompt: 'Converta 11110000 (binário) para decimal.', competency: 'C01', explanation: '128 + 64 + 32 + 16 = 240.', ref: 'comoFunciona' }, ['240']),
    input({ id: 'l02-q3', prompt: 'Converta 0xC0 para decimal.', competency: 'C01', explanation: 'C = 12 → 12×16 = 192.', ref: 'comoFunciona' }, ['192']),
    input({ id: 'l02-q4', prompt: 'Converta 255 para hexadecimal (sem prefixo).', competency: 'C01', explanation: '255 = 1111 1111 = FF.', ref: 'comoFunciona' }, ['ff', '0xff']),
    input({ id: 'l02-q5', prompt: 'Converta 0x3A para binário (8 bits).', competency: 'C01', explanation: '3 = 0011, A = 1010 → 00111010.', ref: 'comoFunciona' }, ['00111010']),
    single({ id: 'l02-q6', prompt: 'A máscara 255.255.255.192 em binário termina o último octeto com:', competency: 'C01', explanation: '192 = 128 + 64 = 11000000.', ref: 'ondeUsado' }, ['11000000', '11100000', '00111111', '10000000'], 0),
    single({ id: 'l02-q7', prompt: 'Um endereço MAC tem quantos bits?', competency: 'C01', explanation: '48 bits = 6 bytes = 12 dígitos hexadecimais.', ref: 'ondeUsado' }, ['32', '48', '64', '128'], 1),
    single({ id: 'l02-q8', prompt: 'Uma tela azul exibe 0x0000007B. O que o profissional deve fazer primeiro?', competency: 'C01', explanation: 'O código completo em hexa identifica o bug check na documentação oficial (0x7B = INACCESSIBLE_BOOT_DEVICE), o que orienta a investigação.', ref: 'exemplos' }, ['Formatar o computador', 'Consultar o código na referência oficial de bug checks da Microsoft', 'Converter o código para decimal e reiniciar', 'Trocar a memória RAM'], 1),
    multi({ id: 'l02-q9', prompt: 'Onde o hexadecimal é usado no dia a dia de TI? (marque todas)', competency: 'C01', explanation: 'MAC, IPv6 e códigos de erro usam hexa. IPv4 é escrito em decimal pontuado.', ref: 'ondeUsado' }, ['Endereços MAC', 'Endereços IPv6', 'Códigos de erro do Windows', 'Notação comum de IPv4 (ex.: 192.168.0.1)'], [0, 1, 2]),
    single({ id: 'l02-q10', prompt: 'O texto “AÃ§Ã£o” aparece no lugar de “Ação” em um arquivo. A causa mais provável é:', competency: 'C01', explanation: 'UTF-8 lido como Windows-1252: os 2 bytes de “ç” viram dois caracteres estranhos.', ref: 'exemplos' }, ['Vírus no arquivo', 'Diferença de codificação de caracteres (UTF-8 lido como outra codificação)', 'Disco com setores defeituosos', 'Fonte não instalada'], 1),
    input({ id: 'l02-q11', prompt: 'Qual o código decimal do caractere “A” em ASCII?', competency: 'C01', explanation: '“A” = 65 = 0x41.', ref: 'comoFunciona' }, ['65']),
    input({ id: 'l02-q12', prompt: 'Converta 1010 (binário) para hexadecimal.', competency: 'C01', explanation: '1010 = 10 = A.', ref: 'comoFunciona' }, ['a', '0xa']),
  ],
  drawCount: 6,
  glossary: [
    { term: 'Bit', def: 'Menor unidade de informação: 0 ou 1.' },
    { term: 'Octeto', def: 'Grupo de 8 bits; termo usado em redes para cada parte de um endereço IPv4.' },
    { term: 'Hexadecimal', def: 'Sistema de base 16 (0–9, A–F); cada dígito equivale a 4 bits.' },
    { term: 'ASCII', def: 'Codificação de 7 bits com 128 caracteres básicos (letras sem acento, dígitos, controle).' },
    { term: 'UTF-8', def: 'Codificação do Unicode de comprimento variável (1 a 4 bytes), compatível com ASCII.' },
    { term: 'OUI', def: 'Organizationally Unique Identifier: os 3 primeiros bytes do MAC, que identificam o fabricante.' },
  ],
}
