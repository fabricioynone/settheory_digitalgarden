const chapterTopics = {
  '1': {
    'Fórmulas e linguagens': [['c1-polish', 'Notação polonesa'], 'c1-propositional', ['c1-firstorder', 'Linguagens de primeira ordem']],
    'Variáveis e substituições': ['c1-boundedvariables', 'c1-substitution', 'c1-formulasubstitution'],
    'Teorias e deduções': ['c1-theories', ['c1-generalization', 'Generalização e instanciação'], 'c1-tautologies', ['c1-proofs', 'Regras de inferência']],
    'Igualdade e definições': [['c1-equality', 'Regras para igualdade'], ['c1-definitions', 'Símbolos por definição']]
  },
  '2': {
    'Princípios de existência': ['axiomas', 'extensao-compreensao', 'potencia-substituicao'],
    'Construções elementares': [['par', 'Pares'], ['uniao-intersecao', 'Operações com conjuntos'], 'classes'],
    'Relações e funções': [['relacoes', 'Produtos cartesianos'], 'funcoes'],
    'Equivalência e ordem': [['equivalencia', 'Relações de equivalência'], ['ordens', 'Relações de ordem']]
  },
  '3': {
    'Construção dos naturais': [['c3-classe', 'A classe dos naturais'], ['c3-ordem', 'Ordem e estrutura'], 'c3-infinito'],
    'Sequências e recursão': ['c3-sequencias', ['c3-recursao', 'Recursão nos naturais']],
    'Aritmética e inteiros': [['c3-aritmetica', 'Aritmética dos naturais'], 'c3-objetosmatematicos']
  },
  '4': {
    'Comparação de tamanhos': ['c4-equipotencia'],
    'Finitude': ['c4-finitos'],
    'Enumeração': ['c4-enumeraveis']
  },
  '5': {
    'Tipos de boa ordem': ['c5-boasordens', 'c5-ordinais', ['c5-substituicao', 'Classificação das boas ordens']],
    'Construções transfinitas': ['c5-inducaorecursao', 'c5-aritmeticaordinal']
  },
  '6': {
    'Cardinais iniciais': [['c6-hartogs', 'Número de Hartogs'], ['c6-alephs', 'Sequência dos alephs']],
    'Operações': ['c6-quadrados', 'c6-aritmeticacardinalbasica']
  },
  '7': {
    'Formulações da Escolha': ['c7-funcoesescolha', 'c7-boaordem', 'c7-zorn'],
    'Uso do axioma': [['c7-aplicacoes', 'Aplicações']]
  },
  '8': {
    'Operações e tamanhos': [['c8-somasprodutos', 'Somas e produtos'], 'c8-cardinalidadecontinuo'],
    'Cofinalidade e exponenciação': ['c8-cofinalidade', 'c8-exponenciacaocardinal']
  },
  '9': {
    'Relações bem-fundadas': ['c9-bemfundada', ['c9-recursaoranks', 'Indução e recursão']],
    'Hierarquia e Regularidade': ['c9-bemfundados', ['c9-vonneumann', 'Hierarquia de Von Neumann'], ['c9-aplicacoesregularidade', 'Aplicações da Regularidade']],
    'Colapso de relações': ['c9-colapsomostowski']
  },
  '10': {
    'Consistência e interpretações': [['c10-consistencia', 'Consistência relativa'], ['c10-interpretacoes', 'Interpretações'], ['c10-consistenciaregularidade', 'Classes transitivas e Regularidade']],
    'Absolutidade': [['c10-novossimbolos', 'Relativização de símbolos'], 'c10-absolutidade', 'c10-absolutidade2']
  },
  '11': {
    'Lógica internalizada': [['c11-expressoesinternalizadas', 'Expressões polonesas'], ['c11-internalizacao', 'Lógica de primeira ordem']],
    'Estruturas e elementaridade': [['c11-estruturas', 'Estruturas para linguagens'], 'c11-elementaridade'],
    'Reflexão e universos': ['c11-reflexao', ['c11-estruturasvalfa', 'Estruturas Vα'], ['c11-estruturashtheta', 'Estruturas H(θ)'], 'c11-zfcm']
  },
  '12': {
    'Definibilidade e construção': ['c12-definibilidade', ['c12-propriedades', 'Propriedades de L']],
    'Axiomas em L': ['c12-zf', ['c12-ac', 'Escolha em L'], ['c12-gch', 'GCH em L']]
  },
  '13': {
    'Fundamentos topológicos': ['c13-basica'],
    'Topologia a partir de ordens': ['c13-topologiapreordem'],
    'Operações com abertos': ['c13-abertosregulares']
  },
  '14': {
    'Combinatória e condições de cadeia': [['c14-deltasystem', 'Δ-sistemas'], ['c14-ordensccc', 'Condição ccc']],
    'Álgebras de Boole': [['c14-completamento', 'Completamento']],
    'Filtros e ideais': ['c14-filtros', 'c14-ideais', 'c14-clubfilter']
  },
  '15': {
    'Genéricos e linguagem': ['c15-ideia', 'c15-nomes', 'c15-anticadeias', 'c15-linguagemforcing'],
    'Relação de forcing': [['c15-forcingexterno', 'Forcing externo'], ['c15-forcinginternoi', 'Definição para fórmulas atômicas'], ['c15-forcinginternoii', 'Propriedades para fórmulas atômicas'], ['c15-forcinginternoiii', 'Sentenças gerais']],
    'Cálculo e máximo': [['c15-calculoforcing', 'Regras de cálculo'], ['c15-misturamaximo', 'Mistura e princípio do máximo']],
    'Extensões genéricas': [['c15-zfc', 'ZFC nas extensões'], 'c15-cardinalpreservation', 'c15-cohennicenames']
  },
  '16': {
    'Imersões e produtos': ['c16-imersoescompletas', 'c16-produtos'],
    'Iterações': ['c16-iteracaodois', 'c16-iteracaogeral']
  },
  A: {
    'Construção dos inteiros': ['ca-inteiros'],
    'Passagem aos racionais': ['ca-racionais'],
    'Construção dos reais': ['ca-reais']
  }
};
