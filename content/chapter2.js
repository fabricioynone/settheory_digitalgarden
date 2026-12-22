const chapter2 = (() => {
  const link = (id, text) => `<a href="#notas/${id}" data-note="${id}">${text}</a>`;
  const equation = (text) => `<div class="equation" role="math">${text}</div>`;
  const check = (question, answer) => `
    <details class="exercise">
      <summary>Para verificar</summary>
      <p>${question}</p><p><strong>Solução.</strong> ${answer}</p>
    </details>`;

  return [
    {
      id: 'axiomas',
      title: 'Os axiomas',
      description: 'A linguagem de pertinência e os princípios de ZFC.',
      body: `
        <p>Na linguagem de primeira ordem da teoria dos conjuntos, <var>∈</var> é o único símbolo não lógico primitivo. Escrevemos <var>x ∈ A</var> para dizer que <var>x</var> é um elemento de <var>A</var>. Os axiomas especificam como essa relação se comporta e quais conjuntos podemos construir.</p>
        <h3>Os nove princípios</h3>
        <dl class="axioms">
          <dt>${link('extensao-compreensao', 'Extensão')}</dt><dd>Conjuntos com os mesmos elementos são iguais.</dd>
          <dt>${link('extensao-compreensao', 'Compreensão')}</dt><dd>Uma fórmula seleciona os elementos de um conjunto dado que a satisfazem.</dd>
          <dt>${link('par', 'Par')}</dt><dd>Dados dois conjuntos, há um conjunto que contém ambos como elementos.</dd>
          <dt>${link('uniao-intersecao', 'União')}</dt><dd>Para cada conjunto <var>A</var>, há um conjunto que contém todos os elementos dos elementos de <var>A</var>.</dd>
          <dt>${link('potencia-substituicao', 'Potência')}</dt><dd>Para cada conjunto <var>A</var>, há um conjunto que contém todos os subconjuntos de <var>A</var>.</dd>
          <dt>Infinito</dt><dd>Existe um conjunto com um elemento vazio e fechado sob a operação de sucessor <var>x ↦ x ∪ {x}</var>.</dd>
          <dt>${link('potencia-substituicao', 'Substituição')}</dt><dd>Se uma fórmula associa um único valor a cada elemento de <var>A</var>, existe um conjunto que contém todos esses valores.</dd>
          <dt>Regularidade</dt><dd>Todo conjunto não vazio <var>A</var> tem um elemento disjunto de <var>A</var>.</dd>
          <dt>Escolha</dt><dd>Para toda coleção de conjuntos não vazios dois a dois disjuntos, existe um conjunto que contém exatamente um elemento de cada membro da coleção.</dd>
        </dl>
        <p>Compreensão e Substituição são <em>esquemas</em>. Cada fórmula admissível dá uma sentença axiomática, com os parâmetros universalmente quantificados. O livro chama de ZF a teoria formada pelos oito primeiros princípios e de ZFC o resultado de acrescentar Escolha.</p>
        <p>As próximas seções acompanham um padrão frequente no livro. Um axioma fornece um conjunto que contém os objetos procurados, a Compreensão seleciona esses objetos e a Extensão dá a unicidade.</p>`
    },
    {
      id: 'extensao-compreensao',
      title: 'Extensão e Compreensão',
      description: 'Igualdade, separação e o conjunto vazio.',
      body: `
        <p>A relação <var>A ⊆ B</var> abrevia <var>∀x (x ∈ A → x ∈ B)</var>. Pelo Axioma da Extensão, duas inclusões dão igualdade.</p>
        ${equation('A = B ⟺ (A ⊆ B ∧ B ⊆ A)')}
        <p>Com a implicação da esquerda para a direita garantida pela lógica da igualdade, o trabalho da Extensão está na implicação recíproca. Ela permite provar igualdade verificando elementos.</p>
        <h3>Separar dentro de um conjunto</h3>
        <p>Fixados um conjunto <var>A</var> e uma fórmula <var>φ(x)</var>, possivelmente com parâmetros, a Compreensão garante um conjunto <var>S</var> tal que</p>
        ${equation('x ∈ S ⟺ (x ∈ A ∧ φ(x)).')}
        <p>A Extensão garante que <var>S</var> é único. Isso justifica a notação <var>{x ∈ A : φ(x)}</var>. Tomando <var>φ(x)</var> como <var>x ≠ x</var>, obtemos o único conjunto sem elementos, denotado por <var>∅</var>.</p>
        <h3>O argumento de Russell</h3>
        <p>A fórmula <var>x ∉ x</var> pode ser usada para separar elementos de qualquer <var>A</var>. Se houvesse um conjunto <var>R</var> que reunisse todos os conjuntos que satisfazem essa fórmula, teríamos <var>R ∈ R ⟺ R ∉ R</var>. Em particular, um conjunto universal permitiria produzir esse <var>R</var> por Compreensão, de modo que o conjunto universal tampouco existe.</p>
        <p>A expressão <var>{x : x ∉ x}</var> ainda pode ser usada como uma abreviação metateórica. Esse é um primeiro exemplo de ${link('classes', 'classe própria')}.</p>
        ${check('Por que ∅ é subconjunto de todo conjunto A?', 'A condição ∀x (x ∈ ∅ → x ∈ A) vale porque nenhum x satisfaz o antecedente.')}`
    },
    {
      id: 'par',
      title: 'O Axioma do Par',
      description: 'Singletos, pares não ordenados e o par de Kuratowski.',
      body: `
        <p>Dados <var>a</var> e <var>b</var>, o Axioma do Par fornece um conjunto que contém ambos. Por ${link('extensao-compreensao', 'Compreensão')}, podemos reter apenas os elementos <var>x</var> tais que <var>x = a ∨ x = b</var>. A Extensão garante que o resultado é único. Escrevemos <var>{a,b}</var> para esse par e <var>{a}</var> para <var>{a,a}</var>.</p>
        <h3>Como guardar a ordem?</h3>
        <p>O par não ordenado satisfaz <var>{a,b} = {b,a}</var>. Para distinguir a primeira coordenada, Kuratowski usa o singleto do primeiro elemento junto do par não ordenado.</p>
        ${equation('⟨a,b⟩ = {{a},{a,b}}')}
        <p>A propriedade que justifica a definição é <var>⟨a,b⟩ = ⟨c,d⟩ ⟺ (a = c ∧ b = d)</var>. Para recuperar <var>a</var>, observe que o único elemento comum a todos os membros de <var>⟨a,b⟩</var> é <var>a</var>. Uma vez recuperado <var>a</var>, se o par tem dois membros, o membro diferente de <var>{a}</var> é <var>{a,b}</var> e tem <var>b</var> como único elemento diferente de <var>a</var>. Se o par tem um único membro, <var>b = a</var>.</p>
        <p>Essa codificação permite tratar ${link('relacoes', 'relações')} como conjuntos de pares e definir suas projeções nas duas coordenadas.</p>
        ${check('Qual é o par ordenado ⟨a,a⟩?', 'Os dois membros da expressão {{a},{a,a}} coincidem com {a}. Logo ⟨a,a⟩ = {{a}}.')}`
    },
    {
      id: 'uniao-intersecao',
      title: 'Uniões, interseções e diferenças',
      description: 'Operações sobre conjuntos e coleções de conjuntos.',
      body: `
        <h3>União</h3>
        <p>Se <var>C</var> é um conjunto de conjuntos, a união <var>⋃C</var> reúne os elementos que pertencem a algum membro de <var>C</var>. O Axioma da União fornece um conjunto que os contém e a ${link('extensao-compreensao', 'Compreensão')} descarta os elementos adicionais.</p>
        ${equation('x ∈ ⋃C ⟺ ∃A ∈ C (x ∈ A)')}
        <p>A união de dois conjuntos é <var>A ∪ B = ⋃{A,B}</var>, usando também o ${link('par', 'Axioma do Par')}. Podemos assim formar <var>{a,b,c}</var> como <var>{a,b} ∪ {c}</var>.</p>
        <h3>Interseção e diferença</h3>
        <p>Se <var>C ≠ ∅</var>, escolha um membro <var>A₀ ∈ C</var>. Todo elemento comum aos membros de <var>C</var> está em <var>A₀</var>. Basta então aplicar Compreensão dentro de <var>A₀</var>.</p>
        ${equation('⋂C = {x ∈ A₀ : ∀A ∈ C (x ∈ A)}')}
        <p>Para dois conjuntos, obtemos <var>A ∩ B = {x ∈ A : x ∈ B}</var>. A diferença <var>A ∖ B = {x ∈ A : x ∉ B}</var> usa o mesmo conjunto de partida.</p>
        <p>No caso vazio, a condição universal da interseção seria satisfeita por todo conjunto. O livro adota <var>⋂∅ = ∅</var> como convenção para que o símbolo de interseção esteja definido para todo argumento.</p>
        ${check('Por que ⋃∅ = ∅ decorre diretamente da definição?', 'Para pertencer à união, x precisaria pertencer a um membro de ∅. A condição existencial falha para todo x.')}`
    },
    {
      id: 'classes',
      title: 'Classes e símbolos definidos',
      description: 'O que uma fórmula descreve e quando ela define um conjunto.',
      body: `
        <p>Uma expressão de classe <var>{x : φ(x)}</var> serve como abreviação. Escrever <var>a ∈ {x : φ(x)}</var> é escrever <var>φ(a)</var>. O uso de uma letra para designar uma classe faz referência à fórmula correspondente, possivelmente com parâmetros.</p>
        <h3>Quando uma classe é um conjunto?</h3>
        <p>A classe é um conjunto se existe <var>A</var> tal que <var>∀x (x ∈ A ⟺ φ(x))</var>. Quando tal <var>A</var> existe, a Extensão garante sua unicidade. Se não existe, a classe é própria. A classe <var>V = {x : x = x}</var> é própria pelo ${link('extensao-compreensao', 'argumento de Russell')}.</p>
        <p>Podemos falar da classe <var>𝒫(A) = {x : x ⊆ A}</var> antes de obter sua existência como conjunto. O ${link('potencia-substituicao', 'Axioma da Potência')} fornece precisamente essa garantia.</p>
        <h3>Inserir um símbolo funcional</h3>
        <p>Para definir um símbolo <var>F</var> a partir de uma fórmula <var>ψ(x,y)</var>, primeiro provamos na teoria que para todo <var>x</var> existe um único <var>y</var> com <var>ψ(x,y)</var>. Podemos então usar <var>F(x)</var> como termo para esse <var>y</var>, com a regra definicional</p>
        ${equation('F(x) = y ⟺ ψ(x,y).')}
        <p>Se a existência única foi provada somente sob uma condição sobre <var>x</var>, podemos fixar um valor fora dessa condição. O tratamento de <var>⋂∅</var> na nota sobre ${link('uniao-intersecao', 'interseções')} é um exemplo.</p>
        ${check('Todo conjunto A determina uma classe?', 'Sim. A classe {x : x ∈ A} é representada pelo próprio A.')}`
    },
    {
      id: 'potencia-substituicao',
      title: 'Potência e Substituição',
      description: 'Reunir subconjuntos e imagens dadas por fórmulas.',
      body: `
        <h3>O conjunto das partes</h3>
        <p>O Axioma da Potência fornece um conjunto contendo todos os subconjuntos de <var>A</var>. Retendo por ${link('extensao-compreensao', 'Compreensão')} apenas os subconjuntos de <var>A</var>, obtemos o conjunto das partes.</p>
        ${equation('𝒫(A) = {x : x ⊆ A}')}
        <p>Todo elemento de <var>𝒫(A)</var> é um conjunto. Em particular, <var>∅ ∈ 𝒫(A)</var> e <var>A ∈ 𝒫(A)</var>.</p>
        <h3>A imagem de um conjunto</h3>
        <p>Suponha que para cada <var>x ∈ A</var> exista um único <var>y</var> tal que <var>φ(x,y)</var>. A Substituição fornece um conjunto <var>B′</var> que contém todos os valores correspondentes. A Compreensão permite separar a imagem exata.</p>
        ${equation('B = {y ∈ B′ : ∃x ∈ A φ(x,y)}')}
        <p>Assim, se <var>F</var> é um ${link('classes', 'símbolo funcional definido')}, a classe dos valores <var>{F(x) : x ∈ A}</var> é um conjunto sob a Substituição.</p>
        <h3>A teoria básica BST</h3>
        <p>O livro reúne Extensão, Compreensão, Par e União com o esquema de Substituição ou Potência. Cada instância é a disjunção entre o Axioma da Potência e uma instância da Substituição. Se Potência falha, o esquema inteiro implica Substituição. A construção do ${link('relacoes', 'produto cartesiano')} ilustra como cada alternativa pode fornecer o conjunto necessário.</p>
        ${check('O que é 𝒫({a})?', 'Os únicos subconjuntos de {a} são ∅ e {a}. Portanto 𝒫({a}) = {∅,{a}}.')}`
    },
    {
      id: 'relacoes',
      title: 'Relações e produtos cartesianos',
      description: 'Conjuntos de pares, relações inversas e composição.',
      body: `
        <p>Uma relação binária é um conjunto de ${link('par', 'pares ordenados')}. Seu domínio reúne as primeiras coordenadas e sua imagem reúne as segundas. Usamos <var>a R b</var> como abreviação de <var>⟨a,b⟩ ∈ R</var>.</p>
        <p>Na codificação de Kuratowski, se <var>⟨a,b⟩ ∈ R</var>, então <var>{a,b} ∈ ⋃R</var> e <var>a,b ∈ ⋃⋃R</var>. Isso dá um conjunto a partir do qual se obtêm domínio e imagem por Compreensão.</p>
        <h3>Produto cartesiano</h3>
        ${equation('A × B = {⟨a,b⟩ : a ∈ A ∧ b ∈ B}')}
        <p>Para construir <var>A × B</var>, considere <var>X = A ∪ B</var>. Com Potência, cada <var>⟨a,b⟩</var> pertence a <var>𝒫(𝒫(X))</var> e podemos separar os pares por Compreensão. Com Substituição, fixamos <var>a ∈ A</var> e reunimos os pares <var>⟨a,b⟩</var> com <var>b ∈ B</var> em um conjunto. Outra aplicação da Substituição reúne essas linhas, cuja união é <var>A × B</var>. Veja ${link('potencia-substituicao', 'Potência e Substituição')}.</p>
        <h3>Inverter e compor</h3>
        <p>A relação inversa <var>R⁻¹</var> troca as coordenadas de cada par de <var>R</var>. A composição <var>S ∘ R</var> percorre primeiro <var>R</var> e depois <var>S</var>.</p>
        ${equation('a (S ∘ R) c ⟺ ∃b (a R b ∧ b S c)')}
        <p>Os pares da composição podem ser separados dentro de <var>dom(R) × im(S)</var>. Entre as relações, as ${link('funcoes', 'funções')} se distinguem pela unicidade da saída.</p>
        ${check('Quais pares estão em S ∘ R se R = {⟨a,b⟩} e S = {⟨b,c⟩,⟨b,d⟩}?', 'Os pares ⟨a,c⟩ e ⟨a,d⟩. Em ambos, b testemunha a condição existencial da composição.')}`
    },
    {
      id: 'funcoes',
      title: 'Funções e famílias',
      description: 'Avaliação, composição e coleções indexadas.',
      body: `
        <p>Uma função é uma ${link('relacoes', 'relação')} <var>f</var> que associa a cada elemento <var>a</var> de seu domínio um único valor, escrito <var>f(a)</var>. A notação <var>f: A → B</var> afirma que o domínio é <var>A</var> e que a imagem está contida em <var>B</var>.</p>
        <h3>Imagens e composição</h3>
        <p>Para <var>X ⊆ A</var> e <var>Y ⊆ B</var>, a imagem direta é <var>f[X] = {f(x) : x ∈ X}</var> e a imagem inversa é <var>f⁻¹[Y] = {x ∈ A : f(x) ∈ Y}</var>. A imagem inversa de um subconjunto existe para qualquer função.</p>
        <p>Para funções vistas como relações, a composição <var>g ∘ f</var> tem domínio <var>{a ∈ dom(f) : f(a) ∈ dom(g)}</var>. Nesse domínio vale <var>(g ∘ f)(a) = g(f(a))</var>. Se <var>f:A → B</var> e <var>g:B → C</var>, a composição está definida em todo <var>A</var>.</p>
        <p>Uma função é injetora quando valores iguais têm entradas iguais. Ela é sobrejetora em <var>B</var> quando todo elemento de <var>B</var> é atingido. Uma bijeção satisfaz as duas condições e sua relação inversa é uma função de <var>B</var> em <var>A</var>.</p>
        <h3>Famílias e compatibilidade</h3>
        <p>Uma família <var>(Aᵢ)ᵢ∈ᴵ</var> é uma função definida em <var>I</var>, com valor <var>Aᵢ</var> no índice <var>i</var>. O produto da família consiste nas funções <var>f</var> com domínio <var>I</var> tais que <var>f(i) ∈ Aᵢ</var> para todo <var>i ∈ I</var>.</p>
        <p>Duas funções são compatíveis quando coincidem na interseção dos domínios. A união de uma família de funções duas a duas compatíveis é uma função: se dois pares na união têm a mesma entrada, a compatibilidade dos membros que os contêm força a igualdade das saídas.</p>
        ${check('Qual condição torna a própria relação inversa de f uma função?', 'A injetividade. Cada saída de f deve estar associada a uma única entrada de f. A relação inversa tem como domínio a imagem de f.')}`
    },
    {
      id: 'equivalencia',
      title: 'Relações de equivalência',
      description: 'Classes de equivalência, quocientes e partições.',
      body: `
        <p>Uma ${link('relacoes', 'relação')} <var>∼</var> sobre <var>A</var> é de equivalência quando é reflexiva, simétrica e transitiva. Ela identifica elementos segundo um critério comum.</p>
        ${equation('[a] = {x ∈ A : x ∼ a}')}
        <h3>Por que as classes formam blocos?</h3>
        <p>Se <var>z</var> pertence a <var>[a]</var> e <var>[b]</var>, então <var>a ∼ z</var> pela simetria e <var>z ∼ b</var> pela definição. Logo <var>a ∼ b</var> pela transitividade. A simetria e a transitividade dão <var>[a] ⊆ [b]</var> e <var>[b] ⊆ [a]</var>, portanto <var>[a] = [b]</var>.</p>
        <p>A reflexividade garante <var>a ∈ [a]</var>. As classes são assim não vazias, cobrem <var>A</var> e classes distintas são disjuntas. O conjunto <var>A/∼ = {[a] : a ∈ A}</var> é o quociente. Ele pode ser obtido por Substituição, ou por Compreensão dentro de <var>𝒫(A)</var> quando usamos Potência.</p>
        <h3>Da partição à relação</h3>
        <p>Dada uma partição de <var>A</var>, defina <var>a ∼ b</var> quando ambos estão no mesmo bloco. A cobertura dá a reflexividade, e a disjunção dos blocos dá a transitividade. A classe de cada <var>a</var> é exatamente o bloco que contém <var>a</var>. Isso recupera a partição inicial.</p>
        ${check('Quais são as classes da relação de igualdade sobre A?', 'A classe de a é o singleto {a}. O quociente é o conjunto de todos os singletos de elementos de A.')}`
    },
    {
      id: 'ordens',
      title: 'Relações de ordem',
      description: 'Pré-ordens, extremos, boas ordens e isomorfismos.',
      body: `
        <p>Uma pré-ordem é reflexiva e transitiva. Uma ordem parcial exige ainda antissimetria, isto é, <var>(x ≤ y ∧ y ≤ x) → x = y</var>. Uma ordem total é uma ordem parcial na qual quaisquer dois elementos são comparáveis. Sua versão estrita é dada por <var>x &lt; y</var> quando <var>x ≤ y</var> e <var>x ≠ y</var>. A versão não estrita obtém-se acrescentando a igualdade.</p>
        <h3>Extremos e cotas</h3>
        <p>Uma cota superior de <var>S</var> é um elemento do conjunto ordenado que está acima de todo elemento de <var>S</var>. O supremo, quando existe, é a menor das cotas superiores. Se o supremo pertence a <var>S</var>, ele é o máximo de <var>S</var>. Um elemento maximal de <var>S</var> é um elemento sem outro estritamente acima dele em <var>S</var>.</p>
        <p>Na ordem por inclusão sobre <var>{{a},{b}}</var>, com <var>a ≠ b</var>, os dois elementos são maximais e nenhum é máximo. A ordem oposta inverte a comparação e troca os papéis de máximos e mínimos, e de supremos e ínfimos.</p>
        <h3>Boas ordens e isomorfismos</h3>
        <p>Uma boa ordem é uma ordem total na qual todo subconjunto não vazio possui um menor elemento. Um isomorfismo entre ordens é uma ${link('funcoes', 'bijeção')} que preserva e reflete a comparação.</p>
        ${equation('x ≤ y ⟺ f(x) ≤ f(y)')}
        <p>Em ordens totais, uma bijeção que preserva a ordem já a reflete. Se <var>x ≰ y</var>, então <var>y &lt; x</var>. A preservação e a injetividade dão <var>f(y) &lt; f(x)</var>, logo <var>f(x) ≰ f(y)</var>.</p>
        ${check('Em 𝒫({a,b}) ordenado por inclusão, qual é o supremo de {{a},{b}}?', 'É {a,b}. Toda cota superior deve conter a e b. O supremo está no conjunto ordenado, enquanto {{a},{b}} não tem máximo.')}`
    }
  ];
})();
