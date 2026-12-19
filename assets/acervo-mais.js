/* Acervo Vivo do Sambarteiro: complemento com personalidades pretas da Bahia (dados de verbetes e publicações públicas) */
(function () {
  "use strict";
  const mais = [
  {
    id: "barbara-carine", nome: "Bárbara Carine Soares Pinheiro", curto: "Química, educadora e criadora da Escola Maria Felipa",
    cats: ["ufba"], mulher: true,
    lugar: "Salvador, BA, onde vive e trabalha.",
    areas: "Ensino de química, educação antirracista, história e cultura afro-brasileira",
    bio: [
      "Bárbara Carine Soares Pinheiro é doutora em Ensino, Filosofia e História das Ciências pela UFBA e pela Universidade Estadual de Feira de Santana, além de professora do Instituto de Química da UFBA.",
      "É idealizadora da Escola Afro-Brasileira Maria Felipa, em Salvador, referência em educação antirracista e afrocentrada para crianças.",
      "Como escritora e divulgadora, leva o debate sobre ciência, raça e educação para um público amplo, dentro e fora da universidade."
    ],
    obras: ["Como ser um educador antirracista (2023)", "História preta das coisas: 50 invenções científico-tecnológicas de pessoas negras (2021)", "Escola Afro-Brasileira Maria Felipa"],
    impacto: "Tornou-se uma das vozes mais conhecidas da educação antirracista no Brasil, mostrando que a ciência também tem história preta.",
    estudo: "Comece por Como ser um educador antirracista e conheça o trabalho da Escola Maria Felipa."
  },
  {
    id: "livia-natalia", nome: "Lívia Natália", curto: "Poeta, professora e pesquisadora da literatura negra",
    cats: ["ufba", "literatura"], mulher: true,
    lugar: "Salvador, BA.",
    areas: "Poesia, literatura afro-brasileira, crítica literária",
    bio: [
      "Lívia Natália é poeta, professora e pesquisadora soteropolitana, doutora em Letras e professora do Instituto de Letras da UFBA.",
      "Sua poesia trata de corpo, memória, racismo, afeto e da experiência das mulheres negras, com linguagem intensa e musical.",
      "Pesquisa e orienta estudos sobre literatura negra, ajudando a formar novas gerações de leitoras, leitores e escritoras."
    ],
    obras: ["Água negra (2011)", "Correntezas e outros estudos marinhos (2015)", "Sobejos do mar (2017)", "Dia bonito pra chover (2017)"],
    impacto: "É uma das principais poetas negras contemporâneas da Bahia e referência no estudo da literatura afro-brasileira na universidade.",
    estudo: "Leia Água negra e escute leituras públicas da autora em saraus e festivais literários."
  },
  {
    id: "florentina-souza", nome: "Florentina da Silva Souza", curto: "Professora e pesquisadora da literatura afro-brasileira",
    cats: ["ufba", "literatura"], mulher: true,
    lugar: "Bahia, onde construiu sua carreira acadêmica na UFBA.",
    areas: "Literatura afro-brasileira, literatura brasileira, crítica literária",
    bio: [
      "Florentina da Silva Souza é professora e pesquisadora do Instituto de Letras da UFBA, dedicada ao estudo das literaturas afro-brasileiras.",
      "Foi uma das responsáveis por consolidar a pesquisa sobre autoras e autores negros nos programas de pós-graduação da universidade.",
      "Organizou coletâneas e publicou ensaios que ajudam a entender como a literatura negra se formou e se afirmou no Brasil."
    ],
    obras: ["Afro-descendência em Cadernos Negros e Jornal do MBC (2005)", "Coletâneas e ensaios sobre literatura afro-brasileira"],
    impacto: "Contribuiu para que a literatura negra fosse reconhecida como campo legítimo de estudo dentro da universidade pública.",
    estudo: "Pesquise os ensaios de Florentina Souza sobre os Cadernos Negros e a literatura afro-brasileira."
  },
  {
    id: "ana-celia-silva", nome: "Ana Célia da Silva", curto: "Educadora pioneira no combate ao racismo nos livros didáticos",
    cats: ["ufba"], mulher: true,
    lugar: "Bahia, onde atuou como professora e pesquisadora.",
    areas: "Educação, representação da pessoa negra, literatura infantil",
    bio: [
      "Ana Célia da Silva é educadora e pesquisadora, professora aposentada da Universidade do Estado da Bahia (UNEB) e doutora em Educação pela UFBA.",
      "Ficou conhecida por pesquisar como a pessoa negra aparece, ou deixa de aparecer, nos livros didáticos e na literatura infantil.",
      "Seu trabalho mostrou que o material escolar pode reforçar estereótipos e defendeu uma educação que valorize a criança negra."
    ],
    obras: ["O estereótipo e o preconceito em relação ao negro no livro de comunicação e expressão do 1º grau (dissertação na UFBA)", "A discriminação do negro no livro didático (1995)"],
    impacto: "Abriu caminho para a crítica antirracista do livro didático e para políticas de representação positiva da população negra na escola.",
    estudo: "Leia A discriminação do negro no livro didático e observe como os livros escolares representam pessoas negras."
  },
  {
    id: "narcimaria-luz", nome: "Narcimária Correia do Patrocínio Luz", curto: "Pedagoga e pesquisadora de educação e cultura negra",
    cats: ["ufba"], mulher: true,
    lugar: "Bahia, onde atuou como professora da UFBA.",
    areas: "Educação, cultura afro-brasileira, juventude negra",
    bio: [
      "Narcimária Correia do Patrocínio Luz é pedagoga, professora e pesquisadora, com atuação ligada à Faculdade de Educação da UFBA.",
      "Dedicou sua trajetória a pensar a educação a partir dos valores civilizatórios afro-brasileiros e da experiência da juventude negra.",
      "Ajudou a articular universidade, comunidades e movimentos negros em projetos de formação e pesquisa."
    ],
    obras: ["Abebe: a criação de novos valores na educação (2000)", "Pesquisas e projetos sobre juventude negra e educação"],
    impacto: "É referência no debate sobre uma educação que reconhece a ancestralidade e a cultura negra como fonte de conhecimento.",
    estudo: "Pesquise o livro Abebe e os projetos de extensão sobre educação e cultura afro-brasileira na UFBA."
  },
  {
    id: "vanda-machado", nome: "Vanda Machado", curto: "Educadora dos saberes ancestrais e da pedagogia do terreiro",
    cats: ["ufba", "matriarcas"], mulher: true,
    lugar: "Salvador, BA.",
    areas: "Educação, ancestralidade, cultura de terreiro",
    bio: [
      "Vanda Machado é educadora, pesquisadora, escritora e ialorixá, uma das principais referências da educação baseada nos saberes ancestrais afro-brasileiros.",
      "Doutora em Educação pela UFBA, criou caminhos pedagógicos inspirados na cultura de terreiro, como o projeto Irê Ayó, em Salvador.",
      "Em 2026 foi homenageada pela Câmara Municipal de Salvador com a Medalha Anísio Teixeira."
    ],
    obras: ["Irê Ayó: uma epistemologia afro-brasileira", "Pele da cor da noite (2003)", "Livros sobre mitologia e educação afro-brasileira"],
    impacto: "Mostrou que o terreiro é também espaço de educação, cuidado e transmissão de conhecimento entre gerações.",
    estudo: "Conheça o projeto Irê Ayó e leia os livros de Vanda Machado sobre educação e ancestralidade."
  },
  {
    id: "wlamyra-albuquerque", nome: "Wlamyra Ribeiro de Albuquerque", curto: "Historiadora da cidadania negra no pós-abolição",
    cats: ["ufba"], mulher: true,
    lugar: "Bahia, onde é professora da UFBA.",
    areas: "História do Brasil, pós-abolição, cidadania e raça",
    bio: [
      "Wlamyra Ribeiro de Albuquerque é historiadora e professora da Faculdade de Filosofia e Ciências Humanas da UFBA.",
      "Pesquisa a experiência da população negra na Bahia depois da abolição, com atenção às lutas por cidadania, trabalho e direitos.",
      "Também escreve livros didáticos e de divulgação que levam a história da população negra para as escolas."
    ],
    obras: ["O jogo da dissimulação: abolição e cidadania negra no Brasil (2009)", "Uma história do negro no Brasil, com Walter Fraga (2006)"],
    impacto: "Ajudou a renovar a história social da Bahia, colocando a população negra como protagonista do pós-abolição.",
    estudo: "Leia O jogo da dissimulação e converse sobre o que mudou, e o que não mudou, depois de 1888."
  },
  {
    id: "julio-braga", nome: "Júlio Braga", curto: "Antropólogo das religiões afro-brasileiras",
    cats: ["ufba"], mulher: false,
    lugar: "Bahia, onde foi professor da UFBA.",
    areas: "Antropologia, candomblé, resistência cultural negra",
    bio: [
      "Júlio Santana Braga foi antropólogo e professor da UFBA, um dos principais estudiosos do candomblé e da resistência negra na Bahia.",
      "Pesquisou a repressão policial aos terreiros e as estratégias de preservação das tradições religiosas afro-brasileiras.",
      "Foi também presidente da Fundação Cultural Palmares e escreveu sobre a presença africana na formação cultural brasileira."
    ],
    obras: ["O jogo de búzios: um estudo da adivinhação no candomblé", "Na gamela do feitiço: repressão e resistência nos candomblés da Bahia (1995)", "Ancestralidade afro-brasileira: o culto de babá egum (1992)"],
    impacto: "Registrou a história de perseguição e resistência dos terreiros, contribuindo para o reconhecimento dessas religiões como patrimônio.",
    estudo: "Leia Na gamela do feitiço para entender a luta dos terreiros contra a repressão."
  },
  {
    id: "muniz-sodre", nome: "Muniz Sodré", curto: "Pensador da comunicação, da cultura negra e do terreiro",
    cats: ["ufba", "literatura"], mulher: false,
    lugar: "São Gonçalo dos Campos, BA, onde nasceu em 1942.",
    areas: "Comunicação, sociologia da cultura, literatura",
    bio: [
      "Muniz Sodré de Araújo Cabral é jornalista, sociólogo, escritor e professor, formado em Direito pela UFBA, um dos maiores pensadores brasileiros da comunicação.",
      "Foi professor titular da Universidade Federal do Rio de Janeiro e escreveu obras fundamentais sobre mídia, racismo e cultura negra.",
      "Em 2024 recebeu o Prêmio Camões, o mais importante da língua portuguesa, tornando-se o primeiro autor baiano a conquistar a honraria."
    ],
    obras: ["O terreiro e a cidade (1988)", "Claros e escuros: identidade, povo e mídia no Brasil (1999)", "Pensar nagô (2017)", "A sociedade incivil (2021)"],
    impacto: "Mostrou como a cultura negra e o terreiro produzem formas próprias de pensar, comunicar e viver em comunidade.",
    estudo: "Comece por O terreiro e a cidade e siga para Pensar nagô."
  },
  {
    id: "ubiratan-castro", nome: "Ubiratan Castro de Araújo", curto: "Historiador e primeiro presidente negro da Fundação Palmares",
    cats: ["ufba"], mulher: false,
    lugar: "Bahia, onde foi professor da UFBA.",
    areas: "História, escravidão, cultura afro-brasileira",
    bio: [
      "Ubiratan Castro de Araújo foi historiador e professor da UFBA, dedicado ao estudo da escravidão, do tráfico e da cultura afro-brasileira.",
      "Foi o primeiro presidente negro da Fundação Cultural Palmares, entre 2007 e 2010.",
      "Participou da criação de espaços de memória e pesquisa sobre a história da população negra na Bahia."
    ],
    obras: ["Pesquisas sobre escravidão e tráfico na Bahia", "Gestão na Fundação Cultural Palmares (2007 a 2010)"],
    impacto: "Fortaleceu a presença de intelectuais negros na gestão de políticas culturais e na pesquisa histórica sobre a diáspora africana.",
    estudo: "Pesquise a trajetória de Ubiratan Castro de Araújo na UFBA e na Fundação Cultural Palmares."
  },
  {
    id: "samuel-vida", nome: "Samuel Vida", curto: "Jurista e professor de Direito da UFBA",
    cats: ["ufba"], mulher: false,
    lugar: "Bahia, onde é professor da Faculdade de Direito da UFBA.",
    areas: "Direito, relações raciais, direitos humanos, ações afirmativas",
    bio: [
      "Samuel Santana Vida é advogado, jurista e professor da Faculdade de Direito da UFBA, com atuação em direitos humanos e relações raciais.",
      "Pesquisa e escreve sobre racismo estrutural, ações afirmativas e acesso da população negra à Justiça.",
      "É uma das vozes do movimento negro no debate jurídico baiano, articulando universidade e sociedade civil."
    ],
    obras: ["Artigos e entrevistas sobre racismo estrutural e ações afirmativas", "Atuação na formação jurídica antirracista na UFBA"],
    impacto: "Contribui para pensar o Direito a partir da luta antirracista e da defesa das ações afirmativas.",
    estudo: "Pesquise as entrevistas e artigos de Samuel Vida sobre racismo estrutural e ações afirmativas."
  },
  {
    id: "jaime-sodre", nome: "Jaime Sodré", curto: "Professor e estudioso da cultura negra e iorubá",
    cats: ["ufba"], mulher: false,
    lugar: "Salvador, BA, onde nasceu em 19/02/1947 e faleceu em 06/08/2020.",
    areas: "Cultura afro-brasileira, língua e cultura iorubá, educação",
    bio: [
      "Jaime Sodré foi professor, pesquisador e intelectual baiano dedicado ao estudo da cultura negra, das tradições iorubás e da educação.",
      "Atuou na formação de estudantes e pesquisadores na Bahia, defendendo a presença da história e da cultura africana nos currículos.",
      "Faleceu em Salvador em 06/08/2020 e foi homenageado por instituições de cultura e educação da Bahia."
    ],
    obras: ["Estudos e aulas sobre cultura afro-brasileira e iorubá", "Tributo Tecnologia Ancestral Jaime Sodré, realizado pela UNEB"],
    impacto: "Deixou legado na valorização do conhecimento africano e afro-brasileiro como parte da formação educacional.",
    estudo: "Pesquise as homenagens e registros sobre o trabalho de Jaime Sodré na educação baiana."
  },
  {
    id: "clelia-cortes", nome: "Clélia Neri Côrtes", curto: "Atriz, diretora e pesquisadora do teatro negro",
    cats: ["ufba", "artes"], mulher: true,
    lugar: "Bahia, onde atuou na Escola de Teatro da UFBA.",
    areas: "Teatro, teatro negro, pesquisa cênica",
    bio: [
      "Clélia Neri Côrtes é atriz, diretora, professora e pesquisadora ligada à Escola de Teatro da UFBA.",
      "Dedicou sua pesquisa às formas espetaculares da diáspora negro-africana, estudando o teatro negro como expressão de memória e resistência.",
      "Levou para a universidade e para o palco discussões sobre arte antirracista e protagonismo negro nas artes cênicas."
    ],
    obras: ["Estudo(s) em teatro(s) negro(s): as formas espetaculares da diáspora negro-africana", "Montagens e pesquisas na Escola de Teatro da UFBA"],
    impacto: "Ajudou a consolidar o teatro negro como campo de pesquisa e criação na Bahia.",
    estudo: "Pesquise os estudos de Clélia Neri Côrtes sobre teatro negro no repositório da UFBA."
  },
  {
    id: "valdecir-nascimento", nome: "Valdecir Nascimento", curto: "Fundadora do Odara, Instituto da Mulher Negra",
    cats: ["matriarcas", "ufba"], mulher: true,
    lugar: "Salvador, BA.",
    areas: "Movimento de mulheres negras, direitos humanos, saúde",
    bio: [
      "Valdecir Nascimento é assistente social e ativista com mais de quatro décadas de atuação no movimento negro da Bahia.",
      "É fundadora do Odara, Instituto da Mulher Negra, organização soteropolitana que atua pela saúde, pelos direitos e pelo enfrentamento da violência contra mulheres negras.",
      "Participa de rodas de conversa e formações sobre lesbianidade negra, racismo e acesso a direitos."
    ],
    obras: ["Odara, Instituto da Mulher Negra", "Ações de formação e incidência política por mulheres negras"],
    impacto: "Fez do Odara uma referência nacional na defesa das mulheres negras e da justiça racial.",
    estudo: "Conheça o trabalho do Odara, Instituto da Mulher Negra, em Salvador."
  },
  {
    id: "luiza-mahin", nome: "Luiza Mahin", curto: "Liderança negra das revoltas da Bahia no século 19",
    cats: ["matriarcas"], mulher: true,
    lugar: "Salvador, BA, século 19.",
    areas: "Resistência negra, Revolta dos Malês",
    bio: [
      "Luiza Mahin é lembrada como uma mulher africana, quituteira e liderança negra em Salvador no século 19.",
      "A tradição histórica e literária a associa à articulação da Revolta dos Malês, de 1835, e a apresenta como mãe do poeta e abolicionista Luiz Gama.",
      "Parte de sua história chega até nós pela memória oral e por textos de Luiz Gama, e por isso é também símbolo da força das mulheres negras que resistiram à escravidão."
    ],
    obras: ["Memória da Revolta dos Malês (1835)", "Referência em poemas, romances e sambas-enredo"],
    impacto: "Tornou-se um dos grandes símbolos femininos da resistência negra e da luta por liberdade na Bahia.",
    estudo: "Pesquise a Revolta dos Malês e leia a carta de Luiz Gama em que ele fala da mãe."
  },
  {
    id: "mae-aninha", nome: "Mãe Aninha", curto: "Fundadora do Ilê Axé Opô Afonjá",
    cats: ["matriarcas"], mulher: true,
    lugar: "Salvador, BA, onde nasceu em 1869 e faleceu em 1938.",
    areas: "Candomblé, liderança religiosa, preservação cultural",
    bio: [
      "Eugênia Anna dos Santos, Mãe Aninha, foi ialorixá e fundadora do Ilê Axé Opô Afonjá, em 1910, no bairro de São Gonçalo do Retiro, em Salvador.",
      "Articulou alianças com intelectuais e autoridades para proteger o candomblé em um tempo de forte perseguição policial às religiões de matriz africana.",
      "Defendeu a preservação dos fundamentos e da língua ritual, formando uma comunidade que se tornou referência mundial."
    ],
    obras: ["Fundação do Ilê Axé Opô Afonjá (1910)", "Criação da Sociedade Cruz Santa do Axé Opô Afonjá"],
    impacto: "Garantiu a continuidade de uma tradição religiosa e cultural que segue viva e reconhecida como patrimônio.",
    estudo: "Conheça a história do Ilê Axé Opô Afonjá e o papel das ialorixás na preservação da cultura afro-brasileira."
  },
  {
    id: "mae-senhora", nome: "Mãe Senhora", curto: "Ialorixá do Opô Afonjá, símbolo de dignidade negra",
    cats: ["matriarcas"], mulher: true,
    lugar: "Bahia, onde nasceu em 1900. Faleceu em Salvador em 1967.",
    areas: "Candomblé, liderança religiosa e comunitária",
    bio: [
      "Maria Bibiana do Espírito Santo, Mãe Senhora, foi ialorixá do Ilê Axé Opô Afonjá, sucessora de Mãe Aninha.",
      "Recebeu artistas, pesquisadores e lideranças, tornando o terreiro um ponto de encontro da cultura negra na Bahia.",
      "Foi homenageada por Vinicius de Moraes e Baden Powell na canção Canto de Ossanha e é lembrada por sua elegância, firmeza e sabedoria."
    ],
    obras: ["Liderança do Ilê Axé Opô Afonjá", "Homenagens na música popular brasileira"],
    impacto: "Representou a autoridade feminina negra e a diplomacia dos terreiros diante da sociedade brasileira.",
    estudo: "Escute Canto de Ossanha e pesquise a história de Mãe Senhora no Opô Afonjá."
  },
  {
    id: "mae-menininha", nome: "Mãe Menininha do Gantois", curto: "Ialorixá do Gantois, matriarca amada da Bahia",
    cats: ["matriarcas"], mulher: true,
    lugar: "Salvador, BA, onde nasceu em 10/02/1894 e faleceu em 13/08/1986.",
    areas: "Candomblé, liderança religiosa, cultura popular",
    bio: [
      "Maria Escolástica da Conceição Nazaré, Mãe Menininha do Gantois, foi ialorixá do Terreiro do Gantois, no bairro da Federação, em Salvador, por mais de seis décadas.",
      "Tornou-se uma das personalidades mais respeitadas da Bahia, recebendo gente do povo, artistas e autoridades.",
      "Foi celebrada por Dorival Caymmi e por inúmeros sambas e canções, e sua morte gerou grande comoção na cidade."
    ],
    obras: ["Liderança do Terreiro do Gantois", "Oração a Mãe Menininha, de Dorival Caymmi"],
    impacto: "É símbolo de acolhimento, ancestralidade e força das matriarcas do candomblé baiano.",
    estudo: "Escute Oração a Mãe Menininha e conheça a história do Terreiro do Gantois."
  },
  {
    id: "mae-olga", nome: "Mãe Olga do Alaketu", curto: "Ialorixá do Alaketu, guardiã da tradição ketu",
    cats: ["matriarcas"], mulher: true,
    lugar: "Salvador, BA, onde nasceu em 1925 e faleceu em 2005.",
    areas: "Candomblé, tradição ketu, patrimônio cultural",
    bio: [
      "Olga Francisca Régis, Mãe Olga do Alaketu, foi ialorixá do Ilê Maroiá Láji, o Terreiro Alaketu, em Salvador, um dos mais antigos da Bahia.",
      "Dirigiu o terreiro por décadas e foi reconhecida por preservar fundamentos da tradição ketu.",
      "Recebeu homenagens e participou de debates sobre a valorização das religiões de matriz africana."
    ],
    obras: ["Liderança do Terreiro Alaketu", "Preservação da tradição ketu em Salvador"],
    impacto: "Manteve viva uma linhagem religiosa antiga e reforçou o papel das mulheres na guarda da memória afro-brasileira.",
    estudo: "Pesquise a história do Terreiro Alaketu e das matriarcas que o conduziram."
  },
  {
    id: "mae-hilda", nome: "Mãe Hilda Jitolu", curto: "Ialorixá e fundadora da Escola Mãe Hilda, do Ilê Aiyê",
    cats: ["matriarcas", "samba"], mulher: true,
    lugar: "Salvador, BA, no bairro da Liberdade.",
    areas: "Candomblé, educação, cultura do Ilê Aiyê",
    bio: [
      "Hilda Dias dos Santos, Mãe Hilda Jitolu, foi ialorixá do Ilê Axé Jitolu, no bairro da Liberdade, em Salvador, e mãe de Antônio Carlos dos Santos, o Vovô, fundador do Ilê Aiyê.",
      "O terreiro foi berço do bloco afro Ilê Aiyê, criado em 1974, e Mãe Hilda foi referência espiritual e afetiva da comunidade.",
      "Criou a Escola Mãe Hilda, voltada à educação de crianças e jovens com base na história e na cultura africana e afro-brasileira."
    ],
    obras: ["Escola Mãe Hilda (Ilê Aiyê)", "Ilê Axé Jitolu"],
    impacto: "Uniu religião, educação e carnaval em um projeto de orgulho e identidade negra na Liberdade.",
    estudo: "Conheça a Escola Mãe Hilda e a história do Ilê Aiyê na Liberdade."
  },
  {
    id: "vovo-ile-aiye", nome: "Vovô do Ilê", curto: "Fundador do Ilê Aiyê, o primeiro bloco afro",
    cats: ["samba", "matriarcas"], mulher: false,
    lugar: "Salvador, BA, bairro da Liberdade.",
    areas: "Blocos afro, música, educação e afirmação negra",
    bio: [
      "Antônio Carlos dos Santos, o Vovô, é fundador do Ilê Aiyê, criado em 1974 na Liberdade e reconhecido como o primeiro bloco afro do Brasil.",
      "O bloco nasceu como resposta ao racismo do carnaval e passou a exaltar a beleza negra, a história africana e o orgulho da população negra.",
      "Sob sua liderança, o Ilê Aiyê criou escola, projetos educativos e uma estética que influenciou todo o carnaval de Salvador."
    ],
    obras: ["Ilê Aiyê (1974)", "Noite da Beleza Negra", "Escola Mãe Hilda"],
    impacto: "Transformou o carnaval em espaço de afirmação política e cultural da população negra.",
    estudo: "Escute os sambas do Ilê Aiyê e pesquise a história da Noite da Beleza Negra."
  },
  {
    id: "zeferina", nome: "Zeferina", curto: "Liderança do Quilombo do Urubu",
    cats: ["matriarcas"], mulher: true,
    lugar: "Salvador, BA, região de Pirajá, século 19.",
    areas: "Resistência quilombola",
    bio: [
      "Zeferina foi uma liderança negra do Quilombo do Urubu, também chamado Quilombo de Pirajá, em Salvador, no início do século 19.",
      "Segundo os registros históricos, teve papel de destaque na organização e na defesa do quilombo diante dos ataques das forças repressoras, por volta de 1826.",
      "Sua história é celebrada pelo movimento negro e por comunidades de Salvador como exemplo de coragem e liderança feminina."
    ],
    obras: ["Memória do Quilombo do Urubu", "Homenagens do movimento negro em Salvador"],
    impacto: "É símbolo da resistência quilombola e da liderança das mulheres negras na luta por liberdade.",
    estudo: "Pesquise a história dos quilombos de Salvador e a figura de Zeferina."
  },
  {
    id: "luiza-mahin-placeholder", nome: "", curto: "", cats: [], mulher: true, lugar: "", areas: "", bio: [], obras: [], impacto: "", estudo: ""
  },
  {
    id: "nelson-rufino", nome: "Nelson Rufino", curto: "Compositor de sambas que marcaram época",
    cats: ["samba"], mulher: false,
    lugar: "Salvador, BA, onde nasceu em 12/09/1942.",
    areas: "Samba, composição",
    bio: [
      "Nelson Rufino foi compositor baiano de samba, autor de canções gravadas por grandes intérpretes da música brasileira.",
      "Entre seus sucessos estão obras que entraram para o repertório do samba e do pagode, com letras sobre amor, cotidiano e malandragem."
    ],
    obras: ["Sambas gravados por nomes como Beth Carvalho e Alcione"],
    impacto: "Levou a musicalidade baiana para o samba nacional.",
    estudo: "Pesquise os sambas de Nelson Rufino gravados por grandes intérpretes."
  },
  {
    id: "lazzo-matumbi", nome: "Lazzo Matumbi", curto: "Cantor e compositor da música negra da Bahia",
    cats: ["samba"], mulher: false,
    lugar: "Salvador, BA.",
    areas: "Música, reggae, samba-reggae, canção negra",
    bio: [
      "Lazzo Matumbi é cantor e compositor soteropolitano, uma das vozes mais importantes da música negra da Bahia.",
      "Participou do movimento dos blocos afro e desenvolveu uma obra que mistura reggae, samba e ritmos afro-baianos, com letras de afirmação negra e crítica social.",
      "É autor de canções que se tornaram hinos contra o racismo."
    ],
    obras: ["14 de Maio", "Álbuns autorais de música negra baiana"],
    impacto: "Fez da música um instrumento de consciência racial e orgulho negro.",
    estudo: "Escute 14 de Maio e reflita sobre a crítica à falsa abolição presente na canção."
  },
  {
    id: "geronimo", nome: "Gerônimo", curto: "Cantor e compositor, voz da negritude baiana",
    cats: ["samba"], mulher: false,
    lugar: "Bahia.",
    areas: "Música, reggae, samba-reggae",
    bio: [
      "Gerônimo Santana é cantor e compositor baiano, conhecido por canções que celebram a cultura negra, o cabelo, a beleza e a resistência do povo negro.",
      "Sua música mistura reggae, ijexá e ritmos afro-baianos e marcou gerações no carnaval e nos palcos da Bahia."
    ],
    obras: ["É d'Oxum", "Eu sou negro"],
    impacto: "Transformou a afirmação da identidade negra em canção popular.",
    estudo: "Escute É d'Oxum e observe como a música celebra a beleza e a ancestralidade negra."
  },
  {
    id: "margareth-menezes", nome: "Margareth Menezes", curto: "Cantora, ministra da Cultura e voz do axé",
    cats: ["samba"], mulher: true,
    lugar: "Salvador, BA.",
    areas: "Música, axé, cultura afro-baiana, gestão cultural",
    bio: [
      "Margareth Menezes é cantora e compositora soteropolitana, uma das grandes vozes da música afro-baiana, com carreira nacional e internacional.",
      "Levou aos palcos do mundo a força dos ritmos de Salvador, do samba-reggae ao afoxé, sempre com forte identidade negra.",
      "Em 2023 assumiu o Ministério da Cultura do Brasil, tornando-se uma das principais gestoras culturais do país."
    ],
    obras: ["Elegibô", "Álbuns de carreira nacional e internacional", "Ministério da Cultura (a partir de 2023)"],
    impacto: "Projetou a música afro-baiana no mundo e levou a pauta da cultura negra para o centro das políticas públicas.",
    estudo: "Escute Elegibô e acompanhe as políticas culturais voltadas à cultura negra."
  },
  {
    id: "gilberto-gil", nome: "Gilberto Gil", curto: "Cantor, compositor e tropicalista baiano",
    cats: ["samba"], mulher: false,
    lugar: "Salvador, BA, onde nasceu em 1942.",
    areas: "Música popular, tropicalismo, gestão cultural",
    bio: [
      "Gilberto Gil é cantor, compositor e instrumentista baiano, um dos criadores do tropicalismo e um dos maiores nomes da música brasileira.",
      "Foi ministro da Cultura entre 2003 e 2008 e é membro da Academia Brasileira de Letras.",
      "Em sua obra, valoriza a cultura afro-brasileira, o reggae e a diversidade cultural do país."
    ],
    obras: ["Aquele abraço", "Refazenda", "Quilombo (trilha)", "Expresso 2222"],
    impacto: "Levou a música e o pensamento cultural brasileiro para o mundo e defendeu políticas de cultura viva.",
    estudo: "Escute Refazenda e pesquise a atuação de Gil no Ministério da Cultura."
  },
  {
    id: "carlinhos-brown", nome: "Carlinhos Brown", curto: "Músico, multi-instrumentista e criador do Timbalada",
    cats: ["samba"], mulher: false,
    lugar: "Salvador, BA, bairro de Candeal.",
    areas: "Percussão, música, projetos sociais",
    bio: [
      "Carlinhos Brown é músico, compositor e produtor soteropolitano, criador da banda percussiva Timbalada, surgida no Candeal.",
      "É conhecido por misturar ritmos afro-baianos com pop, rock e música latina, e por projetos sociais de música para crianças e jovens."
    ],
    obras: ["Timbalada", "Pracatum", "Álbuns e parcerias internacionais"],
    impacto: "Levou a percussão afro-baiana para o mundo e criou oportunidades para jovens do Candeal.",
    estudo: "Escute a Timbalada e conheça o projeto Pracatum no Candeal."
  },
  {
    id: "virginia-rodrigues", nome: "Virgínia Rodrigues", curto: "Cantora de voz marcante descoberta no teatro",
    cats: ["samba", "artes"], mulher: true,
    lugar: "Salvador, BA.",
    areas: "Canto, música negra, teatro",
    bio: [
      "Virgínia Rodrigues é cantora soteropolitana de voz grave e profunda, descoberta enquanto trabalhava e cantava em um teatro de Salvador.",
      "Seu repertório passeia por música sacra afro-brasileira, samba, canções de fé e ritmos populares."
    ],
    obras: ["Sol Negro (1997)", "Nós (2000)"],
    impacto: "Projetou internacionalmente uma sonoridade negra e baiana de grande espiritualidade.",
    estudo: "Escute o álbum Sol Negro."
  },
  {
    id: "larissa-luz", nome: "Larissa Luz", curto: "Cantora, atriz e performer soteropolitana",
    cats: ["samba", "artes"], mulher: true,
    lugar: "Salvador, BA.",
    areas: "Música, teatro, performance",
    bio: [
      "Larissa Luz é cantora, atriz e performer soteropolitana, com trabalho que cruza música negra, teatro e performance.",
      "Suas canções e espetáculos abordam identidade, corpo, feminismo negro e ancestralidade."
    ],
    obras: ["Território Conquistado", "Espetáculos e shows autorais"],
    impacto: "É uma das artistas contemporâneas que renovam a cena musical negra de Salvador.",
    estudo: "Escute Território Conquistado e acompanhe seus espetáculos."
  },
  {
    id: "josyara", nome: "Josyara", curto: "Cantora e compositora de voz e violão",
    cats: ["samba"], mulher: true,
    lugar: "Itabuna, BA, no sul da Bahia.",
    areas: "Música popular, composição",
    bio: [
      "Josyara é cantora, compositora e instrumentista baiana, nascida em Itabuna, reconhecida pela delicadeza e pela força de suas composições.",
      "Sua obra mistura MPB, samba, ijexá e sonoridades regionais, com letras sobre afeto, natureza e identidade."
    ],
    obras: ["Mansa Fúria (2018)", "ÀdeusdarÁ (2023)"],
    impacto: "Representa a nova geração de mulheres negras da música baiana com alcance nacional.",
    estudo: "Escute Mansa Fúria e ÀdeusdarÁ."
  },
  {
    id: "xenia-franca", nome: "Xênia França", curto: "Cantora e compositora de sonoridade afrofuturista",
    cats: ["samba"], mulher: true,
    lugar: "Cruz das Almas, BA, no Recôncavo.",
    areas: "Música, composição, performance",
    bio: [
      "Xênia França é cantora e compositora baiana, do Recôncavo, com uma obra que mistura samba, música negra contemporânea, soul e elementos eletrônicos.",
      "Suas canções celebram a mulher negra, a ancestralidade e a liberdade."
    ],
    obras: ["Xenia (2017)", "Em Nome da Estrela (2019)"],
    impacto: "É referência da música negra contemporânea brasileira e da estética afrofuturista.",
    estudo: "Escute Em Nome da Estrela."
  },
  {
    id: "majur", nome: "Majur", curto: "Cantora e compositora, ícone da música e da diversidade",
    cats: ["samba", "lgbt"], mulher: true,
    lugar: "Salvador, BA.",
    areas: "Música, composição, representatividade trans",
    bio: [
      "Majur é cantora, compositora e multiartista soteropolitana, conhecida por sua voz potente e por canções sobre amor, liberdade e autoestima.",
      "Como mulher trans negra, tornou-se referência de representatividade na música brasileira."
    ],
    obras: ["AmarElo, com Emicida e Pabllo Vittar (2019)", "Singles e projetos autorais"],
    impacto: "Abriu espaço para artistas trans negras na música popular e inspirou jovens LGBT+.",
    estudo: "Escute AmarElo e conheça os trabalhos autorais de Majur."
  },
  {
    id: "mateus-placeholder", nome: "", curto: "", cats: [], mulher: false, lugar: "", areas: "", bio: [], obras: [], impacto: "", estudo: ""
  },
  {
    id: "mestre-bimba", nome: "Mestre Bimba", curto: "Criador da capoeira regional",
    cats: ["artes", "matriarcas"], mulher: false,
    lugar: "Salvador, BA, onde nasceu em 1899. Faleceu em Goiânia em 1974.",
    areas: "Capoeira, educação, cultura popular",
    bio: [
      "Manoel dos Reis Machado, Mestre Bimba, foi capoeirista baiano e criador da capoeira regional, também chamada luta regional baiana.",
      "Em 1932 abriu em Salvador a primeira academia de capoeira registrada, e em 1937 recebeu autorização oficial para seu centro de cultura física, em um tempo em que a capoeira ainda era criminalizada.",
      "Criou sequências de ensino, batizados e uma metodologia que ajudou a tirar a capoeira da marginalização."
    ],
    obras: ["Capoeira regional", "Primeira academia de capoeira (1932)", "Toques e sequências de ensino"],
    impacto: "Foi decisivo para a valorização e a preservação da capoeira como patrimônio cultural brasileiro.",
    estudo: "Pesquise a história da capoeira regional e escute toques tradicionais de berimbau."
  },
  {
    id: "mestre-pastinha", nome: "Mestre Pastinha", curto: "Guardião da capoeira angola",
    cats: ["artes", "matriarcas"], mulher: false,
    lugar: "Salvador, BA, onde nasceu em 1889 e faleceu em 1981.",
    areas: "Capoeira angola, filosofia, pintura",
    bio: [
      "Vicente Ferreira Pastinha, Mestre Pastinha, foi mestre de capoeira angola, filósofo, artista e um dos maiores responsáveis pela preservação da capoeira tradicional.",
      "Dirigiu o Centro Esportivo de Capoeira Angola, no Pelourinho, e deixou escritos e desenhos sobre a arte.",
      "Sua frase célebre, capoeira é mandinga de escravo em ânsia de liberdade, resume sua visão da capoeira como resistência."
    ],
    obras: ["Capoeira Angola (1964)", "Centro Esportivo de Capoeira Angola"],
    impacto: "Preservou a capoeira angola como filosofia, arte e memória da resistência negra.",
    estudo: "Leia Capoeira Angola, de Mestre Pastinha, e escute seus registros cantados."
  },
  {
    id: "mestre-joao-pequeno", nome: "Mestre João Pequeno", curto: "Mestre de capoeira angola e discípulo de Pastinha",
    cats: ["artes"], mulher: false,
    lugar: "Bahia, onde nasceu em 1917. Viveu em Salvador e faleceu em 2011.",
    areas: "Capoeira angola",
    bio: [
      "João Pereira dos Santos, Mestre João Pequeno, foi um dos grandes mestres da capoeira angola, discípulo de Mestre Pastinha.",
      "Ensinou por décadas em sua academia no Forte de Santo Antônio Além do Carmo, em Salvador, formando gerações de capoeiristas no Brasil e no exterior."
    ],
    obras: ["Academia de João Pequeno de Pastinha", "Formação de mestres de capoeira angola"],
    impacto: "Manteve viva a linhagem da capoeira angola de Pastinha.",
    estudo: "Pesquise a academia de João Pequeno no Forte Santo Antônio."
  },
  {
    id: "mestre-joao-grande", nome: "Mestre João Grande", curto: "Mestre de capoeira angola reconhecido no mundo",
    cats: ["artes"], mulher: false,
    lugar: "Itagi, BA, onde nasceu em 1933.",
    areas: "Capoeira angola",
    bio: [
      "João Oliveira dos Santos, Mestre João Grande, é mestre de capoeira angola, discípulo de Mestre Pastinha.",
      "Levou a capoeira angola para os Estados Unidos, onde formou alunos e divulgou a arte como patrimônio afro-brasileiro."
    ],
    obras: ["Ensino da capoeira angola no Brasil e nos Estados Unidos"],
    impacto: "Internacionalizou a capoeira angola mantendo seus fundamentos tradicionais.",
    estudo: "Pesquise a trajetória de Mestre João Grande e a diáspora da capoeira."
  },
  {
    id: "mestre-waldemar", nome: "Mestre Waldemar", curto: "Mestre de capoeira da Liberdade",
    cats: ["artes"], mulher: false,
    lugar: "Salvador, BA, bairro da Liberdade. Faleceu em 1990.",
    areas: "Capoeira, cultura popular",
    bio: [
      "Mestre Waldemar da Paixão foi um lendário capoeirista do bairro da Liberdade, em Salvador, famoso por suas rodas e por sua agilidade.",
      "Foi homenageado por Dorival Caymmi na canção Bahia de Todos os Santos e tornou-se referência da capoeira de rua."
    ],
    obras: ["Rodas de capoeira da Liberdade", "Homenagem em Bahia de Todos os Santos, de Caymmi"],
    impacto: "É símbolo da capoeira popular e da tradição do bairro da Liberdade.",
    estudo: "Escute Bahia de Todos os Santos e repare na citação a Mestre Waldemar."
  },
  {
    id: "mestra-janja", nome: "Mestra Janja", curto: "Mestra de capoeira, educadora e pesquisadora",
    cats: ["artes", "ufba"], mulher: true,
    lugar: "Bahia.",
    areas: "Capoeira, educação, pesquisa",
    bio: [
      "Rosângela Costa Araújo, Mestra Janja, é mestra de capoeira, educadora e pesquisadora, uma das principais referências femininas da capoeira.",
      "Atua na valorização das mulheres na capoeira e na educação a partir de saberes afro-brasileiros, com produção acadêmica sobre o tema."
    ],
    obras: ["Pesquisas sobre capoeira, educação e mulheres", "Grupo Nzinga de Capoeira Angola"],
    impacto: "Fortaleceu o protagonismo das mulheres na capoeira e na educação.",
    estudo: "Pesquise o Grupo Nzinga de Capoeira Angola e os textos de Mestra Janja."
  },
  {
    id: "emanoel-araujo", nome: "Emanoel Araújo", curto: "Artista, curador e fundador do Museu Afro Brasil",
    cats: ["artes"], mulher: false,
    lugar: "Santo Amaro da Purificação, BA, onde nasceu em 1940 e faleceu em 2022.",
    areas: "Artes visuais, gravura, escultura, museologia",
    bio: [
      "Emanoel Araújo foi artista plástico, gravador, escultor, cenógrafo, curador e museólogo baiano.",
      "Foi diretor da Pinacoteca do Estado de São Paulo e fundou, em 2004, o Museu Afro Brasil, dedicado à história e à cultura afro-brasileira.",
      "Sua obra geométrica dialoga com signos africanos e afro-brasileiros."
    ],
    obras: ["Museu Afro Brasil (2004)", "Gravuras e esculturas geométricas"],
    impacto: "Criou uma das mais importantes instituições dedicadas à arte e à memória afro-brasileira.",
    estudo: "Conheça o acervo do Museu Afro Brasil e as gravuras de Emanoel Araújo."
  },
  {
    id: "ayrson-heraclito", nome: "Ayrson Heráclito", curto: "Artista visual e professor da UFRB",
    cats: ["artes", "ufba"], mulher: false,
    lugar: "Macaúbas, BA, onde nasceu em 1968.",
    areas: "Artes visuais, performance, cultura afro-brasileira",
    bio: [
      "Ayrson Heráclito é artista visual, curador, professor e pesquisador baiano, com formação e doutorado ligados à UFBA e atuação como professor da Universidade Federal do Recôncavo da Bahia.",
      "Suas performances e instalações usam elementos como dendê, sal, açúcar e carne para refletir sobre escravidão, diáspora e rituais afro-brasileiros."
    ],
    obras: ["Sacudimentos", "Transmutação da carne", "Bori"],
    impacto: "É um dos artistas brasileiros mais reconhecidos ao tratar da memória da escravidão e da diáspora africana.",
    estudo: "Pesquise as performances Sacudimentos e Transmutação da carne."
  },
  {
    id: "rubem-placeholder", nome: "", curto: "", cats: [], mulher: false, lugar: "", areas: "", bio: [], obras: [], impacto: "", estudo: ""
  },
  {
    id: "nadia-taquary", nome: "Nádia Taquary", curto: "Artista e designer de joias da ancestralidade",
    cats: ["artes"], mulher: true,
    lugar: "Salvador, BA.",
    areas: "Joalheria, design, arte, ancestralidade",
    bio: [
      "Nádia Taquary é artista, designer e joalheira soteropolitana, conhecida por joias e objetos que reverenciam a ancestralidade e a mulher negra.",
      "Seu ateliê em Salvador é espaço de criação e de pesquisa sobre símbolos, materiais e memórias afro-brasileiras."
    ],
    obras: ["Coleções de joias inspiradas na ancestralidade afro-brasileira", "Ateliê Nádia Taquary"],
    impacto: "Transforma a joalheria em linguagem de afirmação cultural e beleza negra.",
    estudo: "Conheça as coleções e o ateliê de Nádia Taquary em Salvador."
  },
  {
    id: "goya-placeholder", nome: "", curto: "", cats: [], mulher: true, lugar: "", areas: "", bio: [], obras: [], impacto: "", estudo: ""
  },
  {
    id: "itamar-vieira", nome: "Itamar Vieira Junior", curto: "Escritor de Torto arado",
    cats: ["literatura"], mulher: false,
    lugar: "Salvador, BA, onde nasceu em 1979.",
    areas: "Literatura, geografia",
    bio: [
      "Itamar Vieira Junior é escritor, geógrafo e servidor público soteropolitano.",
      "Seu romance Torto arado, vencedor de prêmios como Jabuti, Oceanos e LeYa, narra a vida de comunidades rurais do interior da Bahia e se tornou um fenômeno editorial."
    ],
    obras: ["Torto arado (2019)", "Salvar o fogo (2023)", "Coração sem medo (histórias)", "Doramar ou a odisséia"],
    impacto: "Levou para a literatura contemporânea as vozes do povo negro e rural da Bahia.",
    estudo: "Leia Torto arado e depois Salvar o fogo."
  },
  {
    id: "mel-adun", nome: "Mel Adún", curto: "Escritora e organizadora da literatura negra",
    cats: ["literatura"], mulher: true,
    lugar: "Salvador, BA.",
    areas: "Literatura, poesia, edição",
    bio: [
      "Mel Adún é escritora, poeta e editora soteropolitana, autora e organizadora de obras da literatura negra brasileira.",
      "Organizou coletâneas que reuniram escritoras negras e participou de projetos de valorização da memória negra em Salvador."
    ],
    obras: ["As formigas e outros contos", "Coletânea Ogum's Toques Negros, com Alexandre Lima"],
    impacto: "Fortaleceu redes de escritoras e escritores negros e a circulação da literatura negra.",
    estudo: "Pesquise as coletâneas organizadas por Mel Adún."
  },
  {
    id: "lazaro-ramos", nome: "Lázaro Ramos", curto: "Ator, diretor e escritor soteropolitano",
    cats: ["artes", "literatura"], mulher: false,
    lugar: "Salvador, BA, onde nasceu em 1978.",
    areas: "Teatro, cinema, televisão, literatura",
    bio: [
      "Lázaro Ramos é ator, diretor, apresentador e escritor soteropolitano, um dos artistas negros mais reconhecidos do Brasil.",
      "Começou no grupo teatral Olodum, em Salvador, e construiu carreira no cinema, no teatro e na televisão.",
      "Também escreve livros para crianças e adultos sobre identidade e relações raciais."
    ],
    obras: ["Madame Satã (2002)", "Ó Paí, Ó (2007)", "Na minha pele (2017)", "Caderno de rimas do João (2022)"],
    impacto: "Ampliou a representatividade negra no audiovisual brasileiro e no debate público sobre racismo.",
    estudo: "Leia Na minha pele e assista a Ó Paí, Ó, filmado em Salvador."
  },
  {
    id: "rita-batista", nome: "Rita Batista", curto: "Jornalista, apresentadora e atriz baiana",
    cats: ["literatura"], mulher: true,
    lugar: "Salvador, BA.",
    areas: "Jornalismo, televisão, atuação",
    bio: [
      "Rita Batista é jornalista, apresentadora e atriz baiana, conhecida por sua atuação na televisão e pela defesa da representatividade negra.",
      "Apresentou programas na TV Bahia e passou a integrar a equipe do Encontro, na TV Globo, tornando-se referência para mulheres negras na mídia."
    ],
    obras: ["Apresentação de programas de TV", "Estreia como atriz"],
    impacto: "Levou a presença e a voz de mulheres negras baianas para a televisão nacional.",
    estudo: "Acompanhe a trajetória de Rita Batista na televisão e no teatro."
  },
  {
    id: "tia-ma", nome: "Tia Má", curto: "Humorista soteropolitana querida nas redes sociais",
    cats: ["literatura", "artes"], mulher: true,
    lugar: "Salvador, BA.",
    areas: "Humor, internet, cultura popular",
    bio: [
      "Tia Má é humorista soteropolitana que conquistou grande público com vídeos de humor baseados no cotidiano, no jeito de falar e nas relações familiares baianas.",
      "Tornou-se uma das criadoras de conteúdo mais populares de Salvador, com bordões e personagens reconhecidos nas redes sociais."
    ],
    obras: ["Vídeos de humor nas redes sociais", "Participações em programas e publicidade"],
    impacto: "Levou o humor popular soteropolitano e o protagonismo de mulheres negras para o ambiente digital.",
    estudo: "Conheça os vídeos de humor de Tia Má e observe as referências ao cotidiano de Salvador."
  },
  {
    id: "alaide-do-feijao", nome: "Alaíde do Feijão", curto: "Cozinheira e símbolo da alimentação popular em Salvador",
    cats: ["lgbt", "matriarcas"], mulher: true,
    lugar: "Salvador, BA, bairro da Liberdade.",
    areas: "Culinária popular, segurança alimentar, comunidade",
    bio: [
      "Alaíde do Feijão foi uma cozinheira negra muito conhecida em Salvador, especialmente no bairro da Liberdade, pelo feijão e pela comida popular que servia à comunidade.",
      "Seu nome batiza o Restaurante Popular Alaíde do Feijão, na Liberdade, voltado ao combate à fome nas periferias."
    ],
    obras: ["Restaurante Popular Alaíde do Feijão, na Liberdade"],
    impacto: "É lembrada como símbolo de solidariedade, alimentação popular e cuidado comunitário.",
    estudo: "Pesquise a história de Alaíde do Feijão e do restaurante popular que leva seu nome."
  },
  {
    id: "dada", nome: "Dadá", curto: "Cozinheira do Sorriso da Dadá, no Pelourinho",
    cats: ["lgbt"], mulher: true,
    lugar: "Salvador, BA, Centro Histórico.",
    areas: "Culinária baiana",
    bio: [
      "Maria de Lourdes Santos, a Dadá, é cozinheira baiana e dona do restaurante Sorriso da Dadá, no Centro Histórico de Salvador.",
      "Ficou conhecida pela comida baiana caseira, pelo acolhimento e pelo sorriso que dá nome ao restaurante, frequentado por moradores e turistas."
    ],
    obras: ["Restaurante Sorriso da Dadá"],
    impacto: "É referência de empreendedorismo feminino negro e da culinária baiana no Pelourinho.",
    estudo: "Conheça a história do Sorriso da Dadá no Centro Histórico."
  },
  {
    id: "cira-do-acaraje", nome: "Cira do Acarajé", curto: "Baiana de acarajé eternizada em Salvador",
    cats: ["lgbt", "matriarcas"], mulher: true,
    lugar: "Salvador, BA.",
    areas: "Acarajé, tradição das baianas",
    bio: [
      "Lindinalva de Assis, a Cira do Acarajé, foi uma das baianas de acarajé mais famosas de Salvador.",
      "Seu tabuleiro se tornou ponto de encontro e referência da culinária de rua baiana, e ela foi homenageada com uma efígie em Salvador, a primeira dedicada a uma baiana de acarajé."
    ],
    obras: ["Tabuleiro de Cira do Acarajé", "Efígie em homenagem a Cira em Salvador"],
    impacto: "Representa a força das baianas de acarajé como guardiãs de uma tradição afro-brasileira.",
    estudo: "Pesquise a homenagem a Cira do Acarajé e a história do ofício das baianas."
  },
  {
    id: "pri-bar-da-pri", nome: "Pri, do Bar da Pri", curto: "Anfitriã do Bar da Pri, point LGBT+ do Santo Antônio Além do Carmo",
    cats: ["lgbt"], mulher: true,
    lugar: "Salvador, BA, Rua do Passo, 6, Santo Antônio Além do Carmo.",
    areas: "Empreendedorismo, cena LGBT+, vida noturna do Centro Histórico",
    bio: [
      "Pri é a mulher à frente do Bar da Pri, na Rua do Passo, 6, no Santo Antônio Além do Carmo, Centro Histórico de Salvador, a poucos passos da Casa de Castro Alves.",
      "Aberto desde 2020, o bar é declaradamente LGBT+ e se apresenta como um lugar de liberdades, levantando bandeiras antirracistas e feministas e celebrando cada pessoa como ela é.",
      "A programação reúne drag queens, karaokê e DJs, e o espaço já recebeu rodas de conversa sobre lesbianidade negra e acesso a direitos. Clientes destacam o acolhimento de Pri e o ambiente seguro, livre de preconceitos."
    ],
    obras: ["Bar da Pri (desde 2020)", "Rodas de conversa e programação LGBT+ no Santo Antônio Além do Carmo"],
    impacto: "Fez do Bar da Pri um ponto de encontro e acolhimento para a comunidade LGBT+, em especial para mulheres e pessoas negras, no coração do Centro Histórico.",
    estudo: "Conheça a programação do Bar da Pri e a cena LGBT+ do Santo Antônio Além do Carmo."
  },
  {
    id: "tonha-preta", nome: "Tonha Preta", curto: "Marisqueira do Recôncavo que dá nome ao Tonha Preta, Cozinha e Afeto",
    cats: ["lgbt", "matriarcas"], mulher: true,
    lugar: "Nagé, às margens do rio Paraguaçu, no Recôncavo Baiano. Homenageada no Rio Vermelho, em Salvador.",
    areas: "Mariscagem, samba, ancestralidade feminina, gastronomia",
    bio: [
      "Antônia da Conceição, a Tonha Preta, foi marisqueira, filha das águas do rio Paraguaçu, nascida em Nagé, no Recôncavo Baiano. Mãe de 12 filhos e apaixonada por samba, viveu da pesca ao som de cantigas.",
      "Sua filha, Dona Marlene, e sua neta, Jéssica Conceição, criaram no Rio Vermelho, em Salvador, o Tonha Preta, Cozinha e Afeto, um quilombo urbano que homenageia Tonha e a gastronomia do Recôncavo.",
      "O espaço foi inaugurado em novembro de 2024, no mês da Consciência Negra, ainda com Tonha em vida. Ela faleceu às vésperas do primeiro ano do bar, e a família segue firme na homenagem."
    ],
    obras: ["Tonha Preta, Cozinha e Afeto, no Rio Vermelho", "Drink autoral Tonha Preta", "Bolinho da Tonha, participante do Comida di Buteco"],
    impacto: "Tornou-se símbolo de ancestralidade feminina negra, de afeto e de valorização dos saberes das mulheres do Recôncavo.",
    estudo: "Conheça a história do Tonha Preta, Cozinha e Afeto, e os pratos inspirados nas memórias de Dona Marlene."
  },
  {
    id: "jessica-conceicao", nome: "Jéssica Conceição", curto: "Empreendedora e idealizadora do Tonha Preta",
    cats: ["lgbt"], mulher: true,
    lugar: "Salvador, BA, Rio Vermelho.",
    areas: "Empreendedorismo, gastronomia, ancestralidade",
    bio: [
      "Jéssica Conceição é empreendedora soteropolitana e neta de Tonha Preta. Junto com sua mãe, Dona Marlene, idealizou o Tonha Preta, Cozinha e Afeto, no Rio Vermelho.",
      "Criou drinks autorais que homenageiam as mulheres da família, como o Tonha Preta, o Bisa e o Índia, valorizando a ancestralidade feminina."
    ],
    obras: ["Tonha Preta, Cozinha e Afeto", "Drinks autorais Tonha Preta, Bisa e Índia"],
    impacto: "Transformou a memória da avó em um espaço de acolhimento, diversidade e culinária afetiva.",
    estudo: "Conheça os drinks autorais do Tonha Preta e suas histórias de família."
  },
  {
    id: "dona-marlene", nome: "Dona Marlene", curto: "Chef e guardiã das moquecas do Recôncavo",
    cats: ["lgbt"], mulher: true,
    lugar: "Recôncavo Baiano e Salvador, BA.",
    areas: "Gastronomia afro-baiana",
    bio: [
      "Dona Marlene é cozinheira, filha de Tonha Preta e mãe de Jéssica Conceição, e sócia do Tonha Preta, Cozinha e Afeto, no Rio Vermelho.",
      "Suas moquecas de peixe, camarão e mariscada levam para Salvador os sabores e as memórias do Recôncavo."
    ],
    obras: ["Moquecas do Tonha Preta", "Siri Pão, inspirado na infância"],
    impacto: "Mantém viva a culinária de matriz africana do Recôncavo por meio do afeto e da memória.",
    estudo: "Conheça as moquecas e os petiscos do Tonha Preta."
  }
  ];
  window.ACERVO = (window.ACERVO || []).concat(mais.filter(x => x.nome));
})();
