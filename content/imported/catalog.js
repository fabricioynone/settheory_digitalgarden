const bookCatalog = [
  {
    "id": "1",
    "title": "Teorias de primeira ordem",
    "description": "Sintaxe, dedução e os recursos da lógica de primeira ordem.",
    "introHtml": "<div id=\"chap:teoriasPrimeiraOrdem\">\r\n\r\n</div>\r\n<p>A lógica de primeira ordem é um sistema formal que permite expressar propriedades e relações entre objetos por meio dos conectivos lógicos e dos quantificadores “para todo” (<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mo>∀</mo><annotation encoding=\"application/x-tex\">\\forall</annotation></semantics></math>) e “existe” (<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mo>∃</mo><annotation encoding=\"application/x-tex\">\\exists</annotation></semantics></math>), além de símbolos para relações, funções e constantes.</p>\r\n<p>A Teoria dos Conjuntos é uma <em>teoria de primeira ordem</em>, isto é, tem como base a <em>lógica de primeira ordem</em>. Assim, antes de adentrarmos na teoria dos conjuntos, discutiremos noções fundamentais sobre linguagens de primeira ordem e sobre a própria lógica.</p>\r\n<p>Este capítulo não pretende ser uma introdução completa à lógica de primeira ordem. Nosso objetivo é apenas fixar a linguagem e tornar o texto autocontido, fornecendo ao leitor as ferramentas necessárias para a compreensão dos capítulos seguintes.</p>",
    "notes": [
      {
        "id": "c1-polish",
        "title": "Léxicos para a notação polonesa",
        "number": "1.1"
      },
      {
        "id": "c1-propositional",
        "title": "Lógica proposicional",
        "number": "1.2"
      },
      {
        "id": "c1-firstorder",
        "title": "Linguagens de primeira ordem",
        "number": "1.3"
      },
      {
        "id": "c1-boundedvariables",
        "title": "Variáveis ligadas e livres",
        "number": "1.4"
      },
      {
        "id": "c1-substitution",
        "title": "Substituição de variáveis",
        "number": "1.5"
      },
      {
        "id": "c1-theories",
        "title": "Teorias de primeira ordem",
        "number": "1.6"
      },
      {
        "id": "c1-generalization",
        "title": "Generalização e instanciação existencial e universal",
        "number": "1.7"
      },
      {
        "id": "c1-tautologies",
        "title": "Tautologias",
        "number": "1.8"
      },
      {
        "id": "c1-proofs",
        "title": "Regras de inferência derivadas",
        "number": "1.9"
      },
      {
        "id": "c1-formulasubstitution",
        "title": "Substituição de fórmulas",
        "number": "1.10"
      },
      {
        "id": "c1-equality",
        "title": "Regras derivadas para igualdade",
        "number": "1.11"
      },
      {
        "id": "c1-definitions",
        "title": "Adição de símbolos por definição",
        "number": "1.12"
      }
    ]
  },
  {
    "id": "2",
    "title": "Teoria básica dos conjuntos",
    "description": "Um percurso pelos axiomas de ZFC e pelas construções que dão origem a relações, funções e ordens.",
    "introHtml": "",
    "notes": [
      {
        "id": "axiomas",
        "title": "Os Axiomas",
        "number": "2.1"
      },
      {
        "id": "extensao-compreensao",
        "title": "O Axioma da Extensão e o Esquema da Compreensão",
        "number": "2.2"
      },
      {
        "id": "par",
        "title": "O Axioma do Par",
        "number": "2.3"
      },
      {
        "id": "uniao-intersecao",
        "title": "Uniões, interseções e diferenças",
        "number": "2.4"
      },
      {
        "id": "classes",
        "title": "Classes e símbolos definidos",
        "number": "2.5"
      },
      {
        "id": "potencia-substituicao",
        "title": "Potência e Substituição",
        "number": "2.6"
      },
      {
        "id": "relacoes",
        "title": "Relações e produtos cartesianos",
        "number": "2.7"
      },
      {
        "id": "funcoes",
        "title": "Funções e famílias",
        "number": "2.8"
      },
      {
        "id": "equivalencia",
        "title": "Relações de equivalência",
        "number": "2.9"
      },
      {
        "id": "ordens",
        "title": "Relações de ordem",
        "number": "2.10"
      }
    ]
  },
  {
    "id": "3",
    "title": "Números naturais",
    "description": "A construção de ω e as primeiras aplicações da indução e da recursão.",
    "introHtml": "<div id=\"chap:numerosNaturais\">\r\n\r\n</div>\r\n<p>Neste capítulo, construiremos os números naturais a partir das noções conjuntistas desenvolvidas no capítulo anterior. Partindo de discussões intuitivas sobre a ideia de <em>quantidade de elementos</em>, motivaremos a escolha de conjuntos específicos para representar os números naturais naturais. Veremos que os naturais assim definidos satisfazem as propriedades básicas normalmente associadas a eles e estudaremos suas propriedades de ordem. Em seguida, introduziremos as sequências finitas e o Esquema da Recursão, que utilizaremos para definir as operações aritméticas.</p>\r\n<p>Boa parte desse desenvolvimento será feita sem assumir que a classe dos números naturais seja um conjunto. Ao final, introduziremos o Axioma do Infinito e mostraremos que ele equivale à existência desse conjunto, explicitando suas consequências mais elementares.</p>",
    "notes": [
      {
        "id": "c3-classe",
        "title": "A classe dos números naturais",
        "number": "3.1"
      },
      {
        "id": "c3-ordem",
        "title": "A ordem e a estrutura dos números naturais",
        "number": "3.2"
      },
      {
        "id": "c3-sequencias",
        "title": "Sequências finitas",
        "number": "3.3"
      },
      {
        "id": "c3-recursao",
        "title": "Recursão nos números naturais",
        "number": "3.4"
      },
      {
        "id": "c3-aritmetica",
        "title": "A aritmética dos números naturais",
        "number": "3.5"
      },
      {
        "id": "c3-infinito",
        "title": "O Axioma do Infinito",
        "number": "3.6"
      },
      {
        "id": "c3-objetosmatematicos",
        "title": "Números inteiros",
        "number": "3.7"
      }
    ]
  },
  {
    "id": "4",
    "title": "Equipotência e enumerabilidade",
    "description": "Bijeções, conjuntos finitos e diferentes formas de enumerar.",
    "introHtml": "<div id=\"chap:equipotenciaEEnumerabilidade\">\r\n\r\n</div>\r\n<p>No Capítulo <a href=\"#capitulos/3\">3</a>, partimos da ideia de quantidade para construir os números naturais. Ao longo desse caminho, estudamos sua ordem e sua aritmética, reunimos todos eles em um conjunto e construímos, a partir deles, os números inteiros. Agora podemos voltar à pergunta que motivou o início daquela construção: o que significa dizer que dois conjuntos têm a mesma quantidade de elementos?</p>\r\n<p>Para isso, retomaremos a ideia de equipotência: a possibilidade de colocar os elementos de dois conjuntos em correspondência um a um, sem precisar contá-los separadamente. Com ela, poderemos compreender melhor o que significa um conjunto ser finito e investigar o que acontece quando sua quantidade de elementos não é representada por um número natural.</p>\r\n<p>Neste capítulo, introduziremos a noção de enumerabilidade. Esse estudo servirá de base para a teoria dos cardinais, que desenvolveremos no Capítulo <a href=\"#capitulos/6\">6</a>.</p>",
    "notes": [
      {
        "id": "c4-equipotencia",
        "title": "Equipotência",
        "number": "4.1"
      },
      {
        "id": "c4-finitos",
        "title": "Conjuntos finitos",
        "number": "4.2"
      },
      {
        "id": "c4-enumeraveis",
        "title": "Conjuntos enumeráveis",
        "number": "4.3"
      }
    ]
  },
  {
    "id": "5",
    "title": "Números ordinais",
    "description": "Boas ordens, ordinais e recursão transfinita.",
    "introHtml": "<div id=\"chap:numerosOrdinais\">\r\n\r\n</div>\r\n<p>No capítulo anterior, estudamos como comparar conjuntos finitos pela quantidade de seus elementos. Para isso, procuramos correspondências entre eles, sem exigir que seus elementos estivessem dispostos de alguma maneira particular. Agora voltaremos nossa atenção para outra questão: o que significa dizer que dois conjuntos estão ordenados da mesma maneira?</p>\r\n<p>Vimos também que toda ordem total finita pode ser representada por um número natural (Proposição <a href=\"#notas/c4-finitos~prop:boaOrdemFinitaIsomorfaANatural\">4.2.15</a>). Surge, então, uma pergunta: podemos encontrar representantes semelhantes para ordens infinitas?</p>\r\n<p>Para investigar essas questões, retomaremos a noção de boa ordem, já encontrada no estudo dos números naturais. Chegaremos então aos números ordinais, que, em certo sentido, generalizam os números naturais e nos permitem representar e comparar boas ordens, sejam elas finitas ou infinitas. Veremos também como ideias que usamos com os naturais, como a indução e a aritmética, podem ser estendidas a esse novo contexto. Os ordinais servirão, ainda, de base para o estudo dos cardinais, no Capítulo <a href=\"#capitulos/6\">6</a>.</p>",
    "notes": [
      {
        "id": "c5-boasordens",
        "title": "Boas ordens",
        "number": "5.1"
      },
      {
        "id": "c5-ordinais",
        "title": "Números ordinais",
        "number": "5.2"
      },
      {
        "id": "c5-substituicao",
        "title": "Classificação das boas ordens",
        "number": "5.3"
      },
      {
        "id": "c5-inducaorecursao",
        "title": "Indução e recursão transfinitas",
        "number": "5.4"
      },
      {
        "id": "c5-aritmeticaordinal",
        "title": "Aritmética ordinal",
        "number": "5.5"
      }
    ]
  },
  {
    "id": "6",
    "title": "Cardinais e alephs",
    "description": "Cardinais iniciais, a função de Hartogs e operações cardinais básicas.",
    "introHtml": "<div id=\"chap:cardinaisEAlephs\">\r\n\r\n</div>\r\n<p>A partir deste capítulo, passaremos a estudar sistematicamente os tamanhos de conjuntos, com especial atenção aos tamanhos infinitos.</p>\r\n<p>Nos capítulos anteriores, introduzimos a noção de equipotência e desenvolvemos a teoria dos ordinais. Enquanto os ordinais são representantes canônicos de modos de bem ordenar conjuntos, os cardinais representam quantidades de elementos.</p>\r\n<p>Veremos que os cardinais infinitos podem ser organizados em uma sequência transfinita bem ordenada conhecida como sequência dos alephs: <span class=\"display-math\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><semantics><mrow><msub><mi>ℵ</mi><mn>0</mn></msub><mo>,</mo><msub><mi>ℵ</mi><mn>1</mn></msub><mo>,</mo><msub><mi>ℵ</mi><mn>2</mn></msub><mo>,</mo><mi>…</mi><mo>,</mo><msub><mi>ℵ</mi><mi>ω</mi></msub><mo>,</mo><msub><mi>ℵ</mi><mrow><mi>ω</mi><mo>+</mo><mn>1</mn></mrow></msub><mo>,</mo><msub><mi>ℵ</mi><mrow><mi>ω</mi><mo>+</mo><mn>2</mn></mrow></msub><mo>,</mo><mi>…</mi><mo>,</mo><msub><mi>ℵ</mi><mrow><mi>ω</mi><mo>⋅</mo><mn>2</mn></mrow></msub><mo>,</mo><msub><mi>ℵ</mi><mrow><mi>ω</mi><mo>⋅</mo><mn>2</mn><mo>+</mo><mn>1</mn></mrow></msub><mo>,</mo><mi>…</mi></mrow><annotation encoding=\"application/x-tex\">\r\n\\aleph_0, \\aleph_1, \\aleph_2, \\ldots, \\aleph_\\omega, \\aleph_{\\omega+1}, \\aleph_{\\omega+2}, \\ldots, \\aleph_{\\omega\\cdot 2}, \\aleph_{\\omega\\cdot 2 + 1}, \\ldots\r\n</annotation></semantics></math></span></p>\r\n<p>Veremos que a teoria dos cardinais introduz uma nova aritmética, que estende a aritmética dos números naturais e é distinta da aritmética ordinal. Ela nos dará ferramentas básicas para determinar cardinalidades de conjuntos infinitos.</p>",
    "notes": [
      {
        "id": "c6-hartogs",
        "title": "Cardinais e o número de Hartogs",
        "number": "6.1"
      },
      {
        "id": "c6-alephs",
        "title": "A sequência dos alephs",
        "number": "6.2"
      },
      {
        "id": "c6-quadrados",
        "title": "Quadrados de ordinais",
        "number": "6.3"
      },
      {
        "id": "c6-aritmeticacardinalbasica",
        "title": "Aritmética cardinal básica",
        "number": "6.4"
      }
    ]
  },
  {
    "id": "7",
    "title": "O Axioma da Escolha",
    "description": "Funções de escolha, boa-ordenação, lema de Zorn e aplicações.",
    "introHtml": "<div id=\"chap:axiomaDaEscolha\">\r\n\r\n</div>\r\n<p>Nos capítulos anteriores, estudamos os números ordinais e os cardinais, associando a cada conjunto bem-ordenável um ordinal que representa sua quantidade de elementos. Surge, então, uma pergunta: todo conjunto pode ser bem-ordenado? A resposta está ligada a um princípio cuja importância ultrapassa a teoria dos ordinais e dos cardinais: o Axioma da Escolha.</p>\r\n<p>Neste capítulo, apresentaremos diferentes maneiras de formalizar a noção de escolha e provaremos que elas conduzem a formulações equivalentes do axioma. Em seguida, veremos que o axioma equivale ao Teorema da Boa Ordenação, segundo o qual todo conjunto pode ser bem-ordenado (Corolário <a href=\"#notas/c7-boaordem~cor:equivalenciaFuncaoEscolhaBoaOrdem\">7.2.2</a>). Assim, a definição de cardinal dada no capítulo anterior (Definição <a href=\"#notas/c6-hartogs~def:cardinalidadeDeConjuntoBemOrdenavel\">6.1.4</a>) poderá ser aplicada a conjuntos arbitrários.</p>\r\n<p>Estudaremos também o Lema de Zorn (Teorema <a href=\"#notas/c7-zorn~thm:lemaDeZorn\">7.3.1</a>), outro princípio equivalente ao Axioma da Escolha, que permite obter elementos maximais em certas ordens parciais. Por fim, aplicaremos esse lema para demonstrar um resultado fundamental da álgebra linear: todo espaço vetorial possui uma base (Proposição <a href=\"#notas/c7-aplicacoes~prop:existenciaDeBase\">7.4.1</a>).</p>",
    "notes": [
      {
        "id": "c7-funcoesescolha",
        "title": "Funções de Escolha",
        "number": "7.1"
      },
      {
        "id": "c7-boaordem",
        "title": "Conjuntos bem-ordenáveis",
        "number": "7.2"
      },
      {
        "id": "c7-zorn",
        "title": "O Lema de Zorn",
        "number": "7.3"
      },
      {
        "id": "c7-aplicacoes",
        "title": "Aplicações do Axioma da Escolha",
        "number": "7.4"
      }
    ]
  },
  {
    "id": "8",
    "title": "Aritmética cardinal",
    "description": "Somas, produtos, exponenciação cardinal e cofinalidade.",
    "introHtml": "<p>No Capítulo <a href=\"#capitulos/6\">6</a>, introduzimos a soma e o produto de dois cardinais e vimos que, quando ambos são infinitos, essas operações resultam no máximo entre os dois (Teorema <a href=\"#notas/c6-aritmeticacardinalbasica~thm:somaProdutoCardinaisInfinitos\">6.4.12</a>). Esses resultados foram obtidos sem recorrer ao Axioma da Escolha, pois as operações foram definidas diretamente para cardinais.</p>\r\n<p>No Capítulo <a href=\"#capitulos/7\">7</a>, vimos que, com o Axioma da Escolha, qualquer conjunto é bem-ordenável e, portanto, possui uma cardinalidade (Corolário <a href=\"#notas/c7-boaordem~cor:cardinalBemOrdenavel\">7.2.3</a>). Assim, podemos aplicar o cálculo de cardinais ao estudo de conjuntos arbitrários.</p>\r\n<p>Neste capítulo, estenderemos a soma e o produto cardinais a famílias arbitrárias e os relacionaremos às cardinalidades de uniões disjuntas e de produtos cartesianos. Introduziremos também a exponenciação cardinal, que permite contar funções e subconjuntos.</p>\r\n<p>Um exemplo central nesse estudo é o da cardinalidade do contínuo, isto é, a cardinalidade <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mi mathvariant=\"fraktur\">𝔠</mi><annotation encoding=\"application/x-tex\">\\mathfrak c</annotation></semantics></math> do conjunto dos números reais. Mostraremos que os reais são equipotentes ao conjunto das sequências binárias <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><msup><mn>2</mn><mi>ω</mi></msup><annotation encoding=\"application/x-tex\">2^\\omega</annotation></semantics></math>.</p>\r\n<p>No Capítulo <a href=\"#capitulos/7\">7</a>, vimos que, com o Axioma da Escolha, uma união enumerável de conjuntos enumeráveis é enumerável (Proposição <a href=\"#notas/c7-funcoesescolha~prop:uniaoEnumeravelComEscolha\">7.1.10</a>). Em outras palavras, a união de menos de <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><msub><mi>ℵ</mi><mn>1</mn></msub><annotation encoding=\"application/x-tex\">\\aleph_1</annotation></semantics></math> conjuntos de cardinalidade menor que <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><msub><mi>ℵ</mi><mn>1</mn></msub><annotation encoding=\"application/x-tex\">\\aleph_1</annotation></semantics></math> ainda tem cardinalidade menor que <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><msub><mi>ℵ</mi><mn>1</mn></msub><annotation encoding=\"application/x-tex\">\\aleph_1</annotation></semantics></math>. Isso sugere uma pergunta: dado um cardinal infinito <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mi>κ</mi><annotation encoding=\"application/x-tex\">\\kappa</annotation></semantics></math>, quantos conjuntos de cardinalidade menor que <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mi>κ</mi><annotation encoding=\"application/x-tex\">\\kappa</annotation></semantics></math> são necessários para que sua união tenha cardinalidade pelo menos <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mi>κ</mi><annotation encoding=\"application/x-tex\">\\kappa</annotation></semantics></math>? Para responder a essa pergunta, introduziremos a noção de cofinalidade de um ordinal limite e a distinção entre cardinais regulares e singulares. Por fim, estudaremos como a cofinalidade influencia a exponenciação cardinal e quais cálculos podem ser feitos sob a Hipótese Generalizada do Contínuo.</p>",
    "notes": [
      {
        "id": "c8-somasprodutos",
        "title": "Somas e produtos arbitrários de cardinais",
        "number": "8.1"
      },
      {
        "id": "c8-cardinalidadecontinuo",
        "title": "A cardinalidade do contínuo",
        "number": "8.2"
      },
      {
        "id": "c8-cofinalidade",
        "title": "Cardinais regulares e singulares",
        "number": "8.3"
      },
      {
        "id": "c8-exponenciacaocardinal",
        "title": "Exponenciação cardinal e cofinalidade",
        "number": "8.4"
      }
    ]
  },
  {
    "id": "9",
    "title": "Conjuntos e relações bem-fundadas",
    "description": "Regularidade, recursão bem-fundada, hierarquia cumulativa e colapso de Mostowski.",
    "introHtml": "<p>No Capítulo <a href=\"#capitulos/5\">5</a>, vimos que os ordinais nos permitem estender os princípios de indução e recursão para além dos números naturais. Uma propriedade fundamental das boas ordens é que todo subconjunto não vazio possui um menor elemento. Será que é possível estender essas técnicas a relações mais gerais que as boas ordens? Neste capítulo, veremos que sim.</p>\r\n<p>Começaremos estudando relações bem-fundadas: relações binárias para as quais todo conjunto não vazio possui um elemento sem predecessores nesse conjunto. Veremos que essas relações não precisam sequer ser ordens e que, quando os predecessores de cada elemento formam um conjunto, é possível demonstrar princípios de indução e recursão.</p>\r\n<p>Em particular, aplicaremos essas ideias à relação de pertencimento. A partir dos elementos de um conjunto, dos elementos desses elementos e assim por diante, definiremos os conjuntos bem-fundados e estudaremos seus ranks. Introduziremos, então, a hierarquia de von Neumann, uma sequência transfinita de conjuntos indexada pelos ordinais que reúne, ao longo de seus estágios, todos os conjuntos bem-fundados. Veremos que, pelo Axioma da Regularidade, todo conjunto pertence a algum estágio dessa hierarquia. Estudaremos também algumas consequências do axioma, entre elas o Esquema da Coleção.</p>\r\n<p>Por fim, provaremos o Teorema do Colapso de Mostowski (Teorema <a href=\"#notas/c9-colapsomostowski~thm:colapsoDeMostowski\">9.6.8</a>), segundo o qual toda relação bem-fundada e extensional em um conjunto pode ser representada de maneira única pela relação de pertencimento em um conjunto transitivo. Esse resultado amplia a representação de boas ordens por ordinais (Teorema <a href=\"#notas/c5-substituicao~thm:boaOrdemEhIsomorfaAOrdinal\">5.3.1</a>) e será útil no estudo de modelos e interpretações da teoria dos conjuntos.</p>",
    "notes": [
      {
        "id": "c9-bemfundada",
        "title": "Relações bem-fundadas",
        "number": "9.1"
      },
      {
        "id": "c9-recursaoranks",
        "title": "Indução e recursão em relações bem-fundadas e set-like",
        "number": "9.2"
      },
      {
        "id": "c9-bemfundados",
        "title": "Conjuntos bem-fundados",
        "number": "9.3"
      },
      {
        "id": "c9-vonneumann",
        "title": "A Hierarquia de Von Neumann e o Axioma da Regularidade",
        "number": "9.4"
      },
      {
        "id": "c9-aplicacoesregularidade",
        "title": "Aplicações do Axioma da Regularidade",
        "number": "9.5"
      },
      {
        "id": "c9-colapsomostowski",
        "title": "O Colapso de Mostowski",
        "number": "9.6"
      }
    ]
  },
  {
    "id": "10",
    "title": "Provas de consistência básicas e absolutidade",
    "description": "Interpretações, consistência relativa e fórmulas absolutas.",
    "introHtml": "<div id=\"chap:regularidade\">\r\n\r\n</div>\r\n<p>No capítulo anterior, estudamos os conjuntos bem-fundados e vimos que o Axioma da Regularidade afirma que todos os conjuntos são desse tipo. Será que há alguma possibilidade de o Axioma da Regularidade causar contradições, se acrescentado aos demais?</p>\r\n<p>Para responder a perguntas desse tipo, estudaremos interpretações de teorias de primeira ordem, que nos permitirão traduzir fórmulas e demonstrações de uma teoria em outra. Com elas, poderemos mostrar que a consistência de uma teoria implica a de outra.</p>\r\n<p>Como aplicação, consideraremos novamente a classe <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi mathvariant=\"bold\">𝐖</mi><mi mathvariant=\"bold\">𝐅</mi></mrow><annotation encoding=\"application/x-tex\">\\mathbf{WF}</annotation></semantics></math> dos conjuntos bem-fundados. Veremos que, mesmo sem assumir o Axioma da Regularidade, essa classe fornece uma interpretação na qual o axioma vale. Usaremos essa interpretação para mostrar que acrescentar a Regularidade aos demais axiomas de <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi mathvariant=\"normal\">Z</mi><mi mathvariant=\"normal\">F</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{ZF}</annotation></semantics></math> preserva a consistência e, portanto, que <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi mathvariant=\"normal\">Z</mi><mi mathvariant=\"normal\">F</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{ZF}</annotation></semantics></math> e <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><msup><mrow><mi mathvariant=\"normal\">Z</mi><mi mathvariant=\"normal\">F</mi></mrow><mo>−</mo></msup><annotation encoding=\"application/x-tex\">\\mathrm{ZF}^{-}</annotation></semantics></math> são equiconsistentes (Metacorolário <a href=\"#notas/c10-consistenciaregularidade~mcor:regularidadeConsistente\">10.3.13</a>). Um resultado análogo vale para <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi mathvariant=\"normal\">Z</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{ZFC}</annotation></semantics></math> e <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><msup><mrow><mi mathvariant=\"normal\">Z</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>−</mo></msup><annotation encoding=\"application/x-tex\">\\mathrm{ZFC}^{-}</annotation></semantics></math>.</p>\r\n<p>Por fim, veremos como relativizar símbolos introduzidos por definição e estudaremos a noção de absolutidade, o que nos dá métodos gerais para estudar quando uma fórmula conserva seu valor de verdade ao passarmos do universo ambiente a uma interpretação. Essas ferramentas serão muito úteis no estudo das interpretações e dos modelos dos capítulos seguintes.</p>",
    "notes": [
      {
        "id": "c10-consistencia",
        "title": "Consistência relativa entre teorias",
        "number": "10.1"
      },
      {
        "id": "c10-interpretacoes",
        "title": "Interpretações de teorias de primeira ordem",
        "number": "10.2"
      },
      {
        "id": "c10-consistenciaregularidade",
        "title": "Classes transitivas e a consistência relativa do Axioma da Regularidade",
        "number": "10.3"
      },
      {
        "id": "c10-novossimbolos",
        "title": "Relativização de símbolos introduzidos por definição",
        "number": "10.4"
      },
      {
        "id": "c10-absolutidade",
        "title": "Absolutidade de fórmulas",
        "number": "10.5"
      },
      {
        "id": "c10-absolutidade2",
        "title": "Mais sobre absolutidade",
        "number": "10.6"
      }
    ]
  },
  {
    "id": "11",
    "title": "Estruturas para linguagens",
    "description": "Estruturas, satisfação, elementaridade e reflexão.",
    "introHtml": "<div id=\"chap:estruturasLinguagens\">\r\n\r\n</div>\r\n<p>No Capítulo <a href=\"#capitulos/1\">1</a>, fórmulas, demonstrações e teorias foram consideradas a partir de uma metateoria inespecífica a fim de servir de base para a Teoria dos Conjuntos.</p>\r\n<p>Para seguirmos em nosso estudo, porém, queremos que a própria Teoria dos Conjuntos disponha de objetos que codifiquem símbolos, termos e fórmulas, bem como de uma relação que expresse quando uma estrutura satisfaz uma fórmula. Chamaremos essa passagem de <em>internalização da lógica</em>.</p>",
    "notes": [
      {
        "id": "c11-expressoesinternalizadas",
        "title": "Expressões polonesas internalizadas",
        "number": "11.1"
      },
      {
        "id": "c11-internalizacao",
        "title": "A lógica de primeira ordem internalizada",
        "number": "11.2"
      },
      {
        "id": "c11-estruturas",
        "title": "Estruturas para linguagens de primeira ordem",
        "number": "11.3"
      },
      {
        "id": "c11-elementaridade",
        "title": "Subestruturas elementares",
        "number": "11.4"
      },
      {
        "id": "c11-reflexao",
        "title": "Teoremas de reflexão",
        "number": "11.5"
      },
      {
        "id": "c11-estruturasvalfa",
        "title": "As estruturas V(alpha)",
        "number": "11.6"
      },
      {
        "id": "c11-estruturashtheta",
        "title": "As estruturas H(theta)",
        "number": "11.7"
      },
      {
        "id": "c11-zfcm",
        "title": "A Teoria ZFCM",
        "number": "11.8"
      }
    ]
  },
  {
    "id": "12",
    "title": "A classe dos conjuntos construtíveis",
    "description": "Definibilidade e a construção do universo L.",
    "introHtml": "<div id=\"chap:conjuntosConstrutiveis\">\r\n\r\n</div>\r\n<p>Neste capítulo será construída a classe <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mi mathvariant=\"bold\">𝐋</mi><annotation encoding=\"application/x-tex\">\\mathbf L</annotation></semantics></math> dos conjuntos construtíveis. Seus elementos são organizados em uma hierarquia transfinita que em muito lembra a do universo de Von Neumann. A distinção é que, nos estágios sucessores, em vez de se acrescentarem todos os subconjuntos do nível anterior, acrescentam-se apenas aqueles que são definíveis.</p>\r\n<p>Veremos que a classe <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mi mathvariant=\"bold\">𝐋</mi><annotation encoding=\"application/x-tex\">\\mathbf L</annotation></semantics></math> é uma interpretação transitiva de <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi mathvariant=\"normal\">Z</mi><mi mathvariant=\"normal\">F</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{ZF}</annotation></semantics></math> que satisfaz o Axioma da Escolha e a Hipótese Generalizada do Contínuo (<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">H</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{GCH}</annotation></semantics></math>). Com isso, ficam estabelecidos resultados fundamentais de consistência relativa. Ela foi introduzida por Kurt Gödel justamente em seu estudo da consistência do Axioma da Escolha e da <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">H</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{GCH}</annotation></semantics></math> com os demais axiomas da Teoria dos Conjuntos <span class=\"citation\" data-cites=\"godel1938consistency\">(Gödel 1938)</span>.</p>\r\n<h2 class=\"unnumbered\" id=\"bibliography\">Referências</h2>\r\n<div id=\"refs\" class=\"references csl-bib-body hanging-indent\" role=\"list\">\r\n<div id=\"ref-godel1938consistency\" class=\"csl-entry\" role=\"listitem\">\r\nGödel, K. 1938. <span>“The Consistency of the Axiom of Choice and of the Generalized Continuum-Hypothesis”</span>. <em>Proceedings of the National Academy of Sciences of the United States of America</em> 24 (12): 556–57. <a href=\"https://doi.org/10.1073/pnas.24.12.556\">https://doi.org/10.1073/pnas.24.12.556</a>.\r\n</div>\r\n</div>",
    "notes": [
      {
        "id": "c12-definibilidade",
        "title": "Subconjuntos definíveis",
        "number": "12.1"
      },
      {
        "id": "c12-propriedades",
        "title": "Definição e propriedades básicas de L",
        "number": "12.2"
      },
      {
        "id": "c12-zf",
        "title": "L como interpretação de ZF",
        "number": "12.3"
      },
      {
        "id": "c12-ac",
        "title": "O Axioma da Escolha em L",
        "number": "12.4"
      },
      {
        "id": "c12-gch",
        "title": "L e a Hipótese do Contínuo Generalizada",
        "number": "12.5"
      }
    ]
  },
  {
    "id": "13",
    "title": "Topologia geral básica",
    "description": "Noções de topologia, pré-ordens e abertos regulares.",
    "introHtml": "<div id=\"chap:topologiaGeral\">\r\n\r\n</div>\r\n<p>Neste capítulo, reuniremos noções de topologia que serão usadas ao longo do livro.</p>",
    "notes": [
      {
        "id": "c13-basica",
        "title": "Espaços topológicos",
        "number": "13.1"
      },
      {
        "id": "c13-topologiapreordem",
        "title": "A topologia de uma pré-ordem",
        "number": "13.2"
      },
      {
        "id": "c13-abertosregulares",
        "title": "Abertos regulares",
        "number": "13.3"
      }
    ]
  },
  {
    "id": "14",
    "title": "Combinatória infinita",
    "description": "Ideais, filtros, conjuntos clube, ∆-sistemas e álgebras booleanas.",
    "introHtml": "",
    "notes": [
      {
        "id": "c14-deltasystem",
        "title": "Delta systems",
        "number": "14.1"
      },
      {
        "id": "c14-ordensccc",
        "title": "A condição da cadeia enumerável (ccc)",
        "number": "14.2"
      },
      {
        "id": "c14-completamento",
        "title": "Álgebras de Boole e Completamento",
        "number": "14.3"
      },
      {
        "id": "c14-filtros",
        "title": "Filtros",
        "number": "14.4"
      },
      {
        "id": "c14-ideais",
        "title": "Ideais",
        "number": "14.5"
      },
      {
        "id": "c14-clubfilter",
        "title": "O filtro club",
        "number": "14.6"
      }
    ]
  },
  {
    "id": "15",
    "title": "Introdução ao Forcing",
    "description": "Filtros genéricos, nomes, relação de forcing e preservação.",
    "introHtml": "<div id=\"chap:forcing\">\r\n\r\n</div>",
    "notes": [
      {
        "id": "c15-ideia",
        "title": "Ideias iniciais",
        "number": "15.1"
      },
      {
        "id": "c15-nomes",
        "title": "Filtros genéricos e nomes",
        "number": "15.2"
      },
      {
        "id": "c15-anticadeias",
        "title": "Anticadeias e genericidade",
        "number": "15.3"
      },
      {
        "id": "c15-linguagemforcing",
        "title": "A linguagem do forcing",
        "number": "15.4"
      },
      {
        "id": "c15-forcingexterno",
        "title": "A relação de forcing externa",
        "number": "15.5"
      },
      {
        "id": "c15-forcinginternoi",
        "title": "Forcing interno --- Definição para fórmulas atômicas",
        "number": "15.6"
      },
      {
        "id": "c15-forcinginternoii",
        "title": "Forcing interno --- Propriedades para fórmulas atômicas",
        "number": "15.7"
      },
      {
        "id": "c15-forcinginternoiii",
        "title": "Forcing interno --- Sentenças gerais",
        "number": "15.8"
      },
      {
        "id": "c15-calculoforcing",
        "title": "Regras de cálculo com forcing e abreviações",
        "number": "15.9"
      },
      {
        "id": "c15-misturamaximo",
        "title": "Mistura de nomes e princípio do máximo",
        "number": "15.10"
      },
      {
        "id": "c15-zfc",
        "title": "ZFC nas extensões genéricas, pares ordenados e funções",
        "number": "15.11"
      },
      {
        "id": "c15-cardinalpreservation",
        "title": "Preservação de cardinais",
        "number": "15.12"
      },
      {
        "id": "c15-cohennicenames",
        "title": "Forcing de Cohen e nice names",
        "number": "15.13"
      }
    ]
  },
  {
    "id": "16",
    "title": "Forcing iterado",
    "description": "Imersões completas, produtos e iterações de forcing.",
    "introHtml": "<div id=\"chap:forcing-iterado\">\r\n\r\n</div>",
    "notes": [
      {
        "id": "c16-imersoescompletas",
        "title": "Imersões completas e densas",
        "number": "16.1"
      },
      {
        "id": "c16-produtos",
        "title": "Produtos de Forcing",
        "number": "16.2"
      },
      {
        "id": "c16-iteracaodois",
        "title": "Iteração de duas etapas",
        "number": "16.3"
      },
      {
        "id": "c16-iteracaogeral",
        "title": "Forcing iterado geral",
        "number": "16.4"
      }
    ]
  },
  {
    "id": "A",
    "title": "Conjuntos numéricos",
    "description": "Construções dos inteiros, racionais e reais a partir dos naturais.",
    "introHtml": "<div id=\"appendix:numbers\">\r\n\r\n</div>\r\n<p>No Capítulo <a href=\"#capitulos/3\">3</a>, construímos os números naturais a partir dos axiomas de <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><msup><mi mathvariant=\"normal\">Z</mi><mo>−</mo></msup><annotation encoding=\"application/x-tex\">\\mathrm{Z}^{-}</annotation></semantics></math>. Neste capítulo, a partir dos mesmos axiomas, construiremos os números inteiros, os números racionais e os números reais.</p>\r\n<p>Assumiremos o Axioma das Partes e o Axioma do Infinito durante todo o apêndice. Porém, ressaltamos que:</p>\r\n<ul>\r\n<li><p>Sem assumir o Axioma do Infinito nem o Axioma das Partes, é possível tratar, até certo ponto, os números inteiros e os números racionais enquanto classe de objetos.</p></li>\r\n<li><p>Sem assumir o Axioma das Partes, mas assumindo o do Infinito e o Esquema da Substituição, é plenamente possível construir os Inteiros e os Racionais basicamente com a mesma construção apresentada aqui.</p></li>\r\n</ul>\r\n<p>Tais itens não serão tratados nesse texto, pois não são importantes para o resto do livro.</p>",
    "notes": [
      {
        "id": "ca-inteiros",
        "title": "Números inteiros",
        "number": "A.1"
      },
      {
        "id": "ca-racionais",
        "title": "Os números racionais",
        "number": "A.2"
      },
      {
        "id": "ca-reais",
        "title": "Os números reais",
        "number": "A.3"
      }
    ]
  }
];
const bookText = new Map();
