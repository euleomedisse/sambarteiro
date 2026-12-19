/* Acervo Vivo do Sambarteiro: segunda parte do complemento (total de 100 personalidades) */
(function () {
  "use strict";
  const mais = [
  {
    id: "luiz-gama", nome: "Luiz Gama", curto: "Advogado abolicionista, poeta e jornalista",
    cats: ["literatura", "matriarcas"], mulher: false,
    lugar: "Salvador, BA, onde nasceu em 21/06/1830. Faleceu em São Paulo em 24/08/1882.",
    areas: "Direito, abolicionismo, poesia satírica, jornalismo",
    bio: [
      "Luiz Gonzaga Pinto da Gama nasceu livre em Salvador, filho da africana livre Luiza Mahin. Ainda criança, foi vendido ilegalmente como escravizado pelo próprio pai e levado para São Paulo.",
      "Aprendeu a ler, conquistou a liberdade, tornou-se rábula e passou a defender pessoas escravizadas na Justiça, conseguindo a libertação de centenas delas.",
      "Como poeta, publicou Primeiras trovas burlescas de Getulino, com sátiras afiadas contra a sociedade escravista e racista."
    ],
    obras: ["Primeiras trovas burlescas de Getulino (1859)", "Ações judiciais pela libertação de escravizados"],
    impacto: "É um dos maiores símbolos do abolicionismo brasileiro e da resistência negra pela via do Direito e da palavra.",
    estudo: "Leia Primeiras trovas burlescas e a carta em que Luiz Gama conta sua história de vida."
  },
  {
    id: "manuel-faustino", nome: "Manuel Faustino dos Santos Lira", curto: "Jovem alfaiate e líder da Revolta dos Búzios",
    cats: ["matriarcas"], mulher: false,
    lugar: "Bahia, século 18. Executado em Salvador em 1799.",
    areas: "Revolta dos Búzios, luta por liberdade e igualdade",
    bio: [
      "Manuel Faustino dos Santos Lira foi um jovem alfaiate negro, nascido livre, e um dos líderes da Revolta dos Búzios, também chamada Conjuração Baiana, de 1798, em Salvador.",
      "O movimento defendia o fim da escravidão, a igualdade entre as pessoas e a independência, com forte participação de pessoas negras e pardas das camadas populares.",
      "Foi condenado e executado em 1799, junto com outros líderes, e é lembrado como mártir da luta por liberdade."
    ],
    obras: ["Revolta dos Búzios (1798)", "Boletins manuscritos espalhados por Salvador"],
    impacto: "Sua memória representa a coragem da juventude negra que sonhou com uma sociedade livre e igualitária.",
    estudo: "Pesquise a Revolta dos Búzios e o papel dos jovens negros no movimento."
  },
  {
    id: "lucas-dantas", nome: "Lucas Dantas de Amorim Torres", curto: "Soldado e líder da Revolta dos Búzios",
    cats: ["matriarcas"], mulher: false,
    lugar: "Bahia, século 18. Executado em Salvador em 1799.",
    areas: "Revolta dos Búzios, luta por liberdade",
    bio: [
      "Lucas Dantas de Amorim Torres foi soldado e um dos líderes da Revolta dos Búzios, de 1798, em Salvador.",
      "Participou da articulação do movimento que pedia liberdade, igualdade e melhores condições de vida para o povo, e foi executado em 1799."
    ],
    obras: ["Revolta dos Búzios (1798)"],
    impacto: "É lembrado entre os mártires negros da luta por liberdade na Bahia.",
    estudo: "Pesquise os líderes populares da Revolta dos Búzios."
  },
  {
    id: "joao-de-deus", nome: "João de Deus do Nascimento", curto: "Alfaiate e líder da Revolta dos Búzios",
    cats: ["matriarcas"], mulher: false,
    lugar: "Bahia, século 18. Executado em Salvador em 1799.",
    areas: "Revolta dos Búzios, luta por igualdade",
    bio: [
      "João de Deus do Nascimento foi alfaiate e um dos líderes da Revolta dos Búzios, de 1798, em Salvador.",
      "Homem negro livre, defendia o fim da escravidão e da discriminação, e foi executado em 1799 com outros companheiros de luta."
    ],
    obras: ["Revolta dos Búzios (1798)"],
    impacto: "Sua história mostra a participação decisiva de trabalhadores negros nos movimentos por liberdade.",
    estudo: "Pesquise a Conjuração Baiana e seus líderes."
  },
  {
    id: "nega-duda", nome: "Nega Duda", curto: "Sambadeira do Recôncavo, compositora e Makota",
    cats: ["samba"], mulher: true,
    lugar: "São Francisco do Conde, BA, no Recôncavo, onde nasceu em 13/05/1968.",
    areas: "Samba de roda, composição, educação, candomblé",
    bio: [
      "Ducineia Cardoso, a Nega Duda, é cantora, compositora, escritora, sambadeira, arte-educadora e Makota, cargo do candomblé de tradição angola.",
      "É considerada uma das principais referências do samba de roda do Recôncavo Baiano e uma das fundadoras do bloco afro paulista Ilú Obá De Min."
    ],
    obras: ["Samba de Roda Nega Duda", "Ilú Obá De Min"],
    impacto: "Leva o samba de roda e os saberes do Recôncavo para novas gerações, com protagonismo feminino.",
    estudo: "Escute o Samba de Roda Nega Duda e conheça o Ilú Obá De Min."
  },
  {
    id: "tatau", nome: "Tatau", curto: "Cantor e compositor do samba-reggae",
    cats: ["samba"], mulher: false,
    lugar: "Salvador, BA, bairro do Tororó, onde nasceu em 22/01/1969.",
    areas: "Samba-reggae, axé, percussão",
    bio: [
      "Tatau, nome artístico de Gilson Menezes dos Santos Dorea, é cantor, compositor e percussionista soteropolitano.",
      "Foi vocalista do Araketu e é autor de Protesto do Olodum, um dos maiores sucessos do Olodum, com mensagem de afirmação negra."
    ],
    obras: ["Protesto do Olodum", "Araketu é bom demais"],
    impacto: "É uma das vozes marcantes do samba-reggae e da música afro-baiana.",
    estudo: "Escute Protesto do Olodum na voz do Olodum."
  },
  {
    id: "bule-bule", nome: "Bule-Bule", curto: "Repentista, cordelista e mestre da cultura popular",
    cats: ["samba", "literatura"], mulher: false,
    lugar: "Antônio Cardoso, BA, onde nasceu em 22/10/1947.",
    areas: "Repente, cordel, samba sertanejo, coco",
    bio: [
      "Antônio Ribeiro da Conceição, o Bule-Bule, é músico, repentista, escritor e poeta cordelista baiano.",
      "É considerado um mantenedor das tradições musicais sertanejas da Bahia, como o samba sertanejo e o coco, e recebeu a Ordem do Mérito Cultural."
    ],
    obras: ["Cordéis e repentes", "Participação no álbum O futuro não demora, da BaianaSystem"],
    impacto: "Mantém viva a poesia oral e a música popular de raiz negra e sertaneja da Bahia.",
    estudo: "Escute os repentes de Bule-Bule e leia seus cordéis."
  },
  {
    id: "edson-gomes", nome: "Edson Gomes", curto: "O rei do reggae brasileiro",
    cats: ["samba"], mulher: false,
    lugar: "Cachoeira, BA, no Recôncavo, onde nasceu em 03/07/1955.",
    areas: "Reggae, composição",
    bio: [
      "Edson Gomes é cantor e compositor nascido em Cachoeira, no Recôncavo Baiano, amplamente considerado o maior nome do reggae no Brasil.",
      "Suas músicas falam de desigualdade social, violência, pobreza e do cotidiano do povo negro e trabalhador."
    ],
    obras: ["Camelô", "Álbuns de reggae com crítica social"],
    impacto: "Fez do reggae uma voz de denúncia e resistência a partir do Recôncavo.",
    estudo: "Escute os clássicos de Edson Gomes e observe as letras de crítica social."
  },
  {
    id: "maria-marighella", nome: "Maria Marighella", curto: "Atriz, gestora cultural e política",
    cats: ["artes", "ufba"], mulher: true,
    lugar: "Salvador, BA, onde nasceu em 16/01/1976.",
    areas: "Teatro, cultura, política",
    bio: [
      "Maria Fernandes Marighella é atriz e política soteropolitana, graduada em Artes Cênicas pela UFBA.",
      "Foi vereadora de Salvador e preside a Fundação Nacional de Artes (Funarte) desde 2023. É neta do guerrilheiro Carlos Marighella."
    ],
    obras: ["Presidência da Funarte", "Mandato como vereadora de Salvador"],
    impacto: "Representa a presença de mulheres negras na gestão cultural e na política.",
    estudo: "Acompanhe as políticas da Funarte voltadas à diversidade cultural."
  },
  {
    id: "russo-passapusso", nome: "Russo Passapusso", curto: "Vocalista e compositor da BaianaSystem",
    cats: ["samba"], mulher: false,
    lugar: "Salvador, BA.",
    areas: "Música, sound system, poesia",
    bio: [
      "Russo Passapusso é cantor, compositor e poeta soteropolitano, vocalista da BaianaSystem.",
      "Suas letras misturam crítica social, cultura negra, carnaval e religiosidade afro-brasileira, com forte diálogo com a juventude."
    ],
    obras: ["BaianaSystem, álbuns Duas Cidades e O futuro não demora", "Lucro, com participação de Gilberto Gil"],
    impacto: "Renovou a música afro-baiana com a cultura sound system e letras potentes.",
    estudo: "Escute os álbuns da BaianaSystem e leia as letras de Russo Passapusso."
  },
  {
    id: "rachel-reis", nome: "Rachel Reis", curto: "Cantora e compositora da nova música baiana",
    cats: ["samba"], mulher: true,
    lugar: "Bahia.",
    areas: "Música popular, pagode, composição",
    bio: [
      "Rachel Reis é cantora e compositora baiana, uma das vozes femininas em destaque na nova música da Bahia.",
      "Mistura pagode, samba e pop em canções sobre amor, autoestima e cotidiano."
    ],
    obras: ["Singles e projetos autorais de pagode e samba"],
    impacto: "Amplia o espaço de mulheres negras no pagode e na música baiana contemporânea.",
    estudo: "Escute os trabalhos autorais de Rachel Reis."
  },
  {
    id: "tiago-santana", nome: "Tiago Sant'Ana", curto: "Artista visual da memória afro-brasileira",
    cats: ["artes"], mulher: false,
    lugar: "Santo Antônio de Jesus, BA, no Recôncavo.",
    areas: "Artes visuais, performance, fotografia",
    bio: [
      "Tiago Sant'Ana é artista visual, professor e pesquisador baiano, do Recôncavo.",
      "Seu trabalho investiga a história do açúcar, da escravidão e das heranças africanas na Bahia, usando cerâmica, performance, vídeo e instalação."
    ],
    obras: ["Trabalhos sobre o ciclo do açúcar e a memória da escravidão no Recôncavo"],
    impacto: "É um dos artistas contemporâneos que revisitam criticamente a história afro-brasileira.",
    estudo: "Pesquise as exposições de Tiago Sant'Ana sobre açúcar e diáspora."
  },
  {
    id: "erico-bras", nome: "Érico Brás", curto: "Ator e humorista do Tá no Ar",
    cats: ["artes"], mulher: false,
    lugar: "Salvador, BA.",
    areas: "Teatro, televisão, humor",
    bio: [
      "Érico Brás é ator, humorista e diretor soteropolitano, conhecido por trabalhos no teatro, no cinema e na televisão.",
      "Integrou o elenco do programa humorístico Tá no Ar, da TV Globo, e atua também como diretor."
    ],
    obras: ["Tá no Ar: a TV na TV", "Trabalhos no teatro e no cinema"],
    impacto: "Levou o humor e a presença negra baiana para a televisão nacional.",
    estudo: "Conheça a trajetória de Érico Brás no teatro baiano e na TV."
  },
  {
    id: "roque-ferreira", nome: "Roque Ferreira", curto: "Compositor e cantor do Recôncavo",
    cats: ["samba"], mulher: false,
    lugar: "São Félix, BA, no Recôncavo.",
    areas: "Samba, samba-chula, composição",
    bio: [
      "Roque Ferreira é compositor, cantor e pesquisador da música do Recôncavo Baiano, parceiro frequente de Roberto Mendes.",
      "Sua obra valoriza o samba-chula, o samba de roda e as tradições populares do Recôncavo."
    ],
    obras: ["Parcerias com Roberto Mendes", "Canções sobre o Recôncavo"],
    impacto: "Divulgou a música tradicional do Recôncavo para todo o Brasil.",
    estudo: "Escute as parcerias de Roque Ferreira e Roberto Mendes."
  },
  {
    id: "roberto-mendes", nome: "Roberto Mendes", curto: "Cantor, compositor e violonista do Recôncavo",
    cats: ["samba"], mulher: false,
    lugar: "Cachoeira, BA, no Recôncavo.",
    areas: "Samba-chula, violão, composição",
    bio: [
      "Roberto Mendes é cantor, compositor e violonista nascido em Cachoeira, no Recôncavo Baiano.",
      "É um dos grandes divulgadores do samba-chula e das tradições musicais do Recôncavo, em parceria com Roque Ferreira."
    ],
    obras: ["Álbuns dedicados ao samba-chula e ao Recôncavo"],
    impacto: "Levou o samba de roda e o samba-chula aos palcos e festivais do país.",
    estudo: "Escute Roberto Mendes cantando samba-chula."
  },
  {
    id: "neguinho-do-samba", nome: "Neguinho do Samba", curto: "Mestre da percussão e criador do samba-reggae",
    cats: ["samba"], mulher: false,
    lugar: "Salvador, BA.",
    areas: "Percussão, Olodum, samba-reggae",
    bio: [
      "Antônio Luís Alves de Souza, o Neguinho do Samba, foi mestre de percussão do Olodum e é apontado como criador do samba-reggae, ritmo que marcou o carnaval de Salvador.",
      "Formou gerações de percussionistas e levou a batida do Olodum para o mundo."
    ],
    obras: ["Criação do samba-reggae", "Direção musical do Olodum"],
    impacto: "Criou uma linguagem rítmica que se tornou símbolo da música afro-baiana.",
    estudo: "Escute os tambores do Olodum e pesquise a origem do samba-reggae."
  },
  {
    id: "joao-jorge", nome: "João Jorge Rodrigues", curto: "Presidente e uma das lideranças históricas do Olodum",
    cats: ["samba", "matriarcas"], mulher: false,
    lugar: "Salvador, BA, bairro do Maciel e Pelourinho.",
    areas: "Blocos afro, movimento negro, educação",
    bio: [
      "João Jorge Santos Rodrigues é uma das lideranças históricas do Olodum, bloco afro fundado em 1979 no Maciel, Pelourinho.",
      "Atuou para transformar o Olodum em um projeto cultural, educacional e político de valorização da população negra."
    ],
    obras: ["Olodum", "Escola Olodum e projetos sociais"],
    impacto: "Ajudou a consolidar os blocos afro como força cultural e educativa.",
    estudo: "Conheça a história do Olodum e seus projetos educativos."
  },
  {
    id: "camafeu-de-oxossi", nome: "Camafeu de Oxóssi", curto: "Sambista, ogã e figura lendária do samba baiano",
    cats: ["samba"], mulher: false,
    lugar: "Salvador, BA.",
    areas: "Samba, candomblé, cultura popular",
    bio: [
      "Camafeu de Oxóssi foi sambista, ogã e personalidade marcante da cultura popular de Salvador, conhecido pela elegância e pela ligação com o samba e o candomblé.",
      "Foi retratado por artistas e pesquisadores como símbolo da boemia e da tradição negra soteropolitana."
    ],
    obras: ["Memória do samba e das rodas de Salvador"],
    impacto: "É lembrado como um dos personagens que ajudaram a construir a identidade do samba baiano.",
    estudo: "Pesquise a história de Camafeu de Oxóssi e do samba em Salvador."
  },
  {
    id: "tulani-massai", nome: "Tulani Massai", curto: "Cantora do bloco Filhas de Gandhy",
    cats: ["samba", "lgbt"], mulher: true,
    lugar: "Salvador, BA.",
    areas: "Música, carnaval, cena LGBT+",
    bio: [
      "Tulani Massai é cantora soteropolitana, conhecida como cantora do bloco Filhas de Gandhy.",
      "Apresenta-se em eventos culturais e LGBT+ de Salvador, como a roda de conversa sobre lesbianidade negra realizada no Bar da Pri em 2023."
    ],
    obras: ["Apresentações com o Filhas de Gandhy", "Shows em eventos culturais de Salvador"],
    impacto: "Leva a voz de mulheres negras ao carnaval e aos espaços de diversidade da cidade.",
    estudo: "Conheça o bloco Filhas de Gandhy e as apresentações de Tulani Massai."
  },
  {
    id: "popo-do-ile", nome: "Popó do Ilê", curto: "Cofundador do Ilê Aiyê",
    cats: ["samba", "matriarcas"], mulher: false,
    lugar: "Salvador, BA, bairro do Curuzu.",
    areas: "Blocos afro, carnaval, afirmação negra",
    bio: [
      "Apolônio de Jesus, o Popó, foi cofundador do Ilê Aiyê, criado em 1º de novembro de 1974 no Curuzu, ao lado de Antônio Carlos dos Santos, o Vovô.",
      "Participou da construção do primeiro bloco afro do Brasil, que nasceu com a proposta de ser um bloco negro e de celebrar a cultura de origem africana."
    ],
    obras: ["Fundação do Ilê Aiyê (1974)"],
    impacto: "É lembrado como um dos idealizadores do movimento dos blocos afro em Salvador.",
    estudo: "Pesquise a história da fundação do Ilê Aiyê e o papel de Popó."
  },
  {
    id: "alberto-pitta", nome: "Alberto Pitta", curto: "Artista e fundador do Cortejo Afro",
    cats: ["artes", "samba"], mulher: false,
    lugar: "Salvador, BA.",
    areas: "Artes visuais, estamparia, blocos afro",
    bio: [
      "Alberto Pitta é artista visual soteropolitano e fundador do Cortejo Afro, bloco afro que se tornou símbolo do carnaval de Salvador.",
      "É conhecido por suas estampas e trabalhos visuais inspirados na ancestralidade africana e na cultura afro-baiana."
    ],
    obras: ["Cortejo Afro", "Estampas e exposições de arte afro-brasileira"],
    impacto: "Uniu arte visual, moda e carnaval em um projeto de ancestralidade e afirmação negra.",
    estudo: "Conheça as estampas de Alberto Pitta e a história do Cortejo Afro."
  },
  {
    id: "irmao-lazaro", nome: "Irmão Lázaro", curto: "Cantor que marcou a fase áurea do Olodum",
    cats: ["samba"], mulher: false,
    lugar: "Bahia.",
    areas: "Samba-reggae, canto",
    bio: [
      "Irmão Lázaro foi cantor baiano e um dos vocalistas mais lembrados do Olodum, em uma das fases de maior projeção do bloco afro.",
      "Sua voz ficou associada ao samba-reggae e aos sucessos do Olodum que ganharam o Brasil."
    ],
    obras: ["Gravações com o Olodum"],
    impacto: "Ajudou a popularizar o samba-reggae do Olodum no país.",
    estudo: "Escute os registros do Olodum com Irmão Lázaro."
  },
  {
    id: "marcio-victor", nome: "Márcio Victor", curto: "Cantor do Psirico e inovador do pagodão",
    cats: ["samba"], mulher: false,
    lugar: "Salvador, BA.",
    areas: "Pagodão, música popular",
    bio: [
      "Márcio Victor é cantor, compositor e percussionista soteropolitano, líder da banda Psirico.",
      "É reconhecido por renovar a batida do pagodão baiano e por levar o gênero para públicos de todo o Brasil."
    ],
    obras: ["Psirico", "Projetos autorais de pagodão"],
    impacto: "Representa a força popular do pagodão e da periferia de Salvador.",
    estudo: "Escute o Psirico e conheça a história do pagodão baiano."
  },
  {
    id: "mae-mirinha", nome: "Mãe Mirinha do Portão", curto: "Ialorixá e matriarca do Gantois",
    cats: ["matriarcas"], mulher: true,
    lugar: "Salvador, BA.",
    areas: "Candomblé, liderança religiosa",
    bio: [
      "Mãe Mirinha do Portão foi ialorixá ligada ao Terreiro do Gantois, em Salvador, e uma das matriarcas respeitadas do candomblé baiano.",
      "Em 2024, a Secretaria de Turismo da Bahia celebrou os 100 anos de Mãe Mirinha do Portão como parte da valorização do afroturismo."
    ],
    obras: ["Liderança religiosa no Gantois", "Celebração do centenário em 2024"],
    impacto: "Integra a linhagem de mulheres que sustentaram os terreiros e a memória afro-religiosa de Salvador.",
    estudo: "Pesquise a história de Mãe Mirinha do Portão e do Terreiro do Gantois."
  },
  {
    id: "dona-nicinha", nome: "Dona Nicinha do Samba", curto: "Matriarca do samba de roda do Recôncavo",
    cats: ["samba", "matriarcas"], mulher: true,
    lugar: "São Francisco do Conde, BA, no Recôncavo.",
    areas: "Samba de roda, educação, tradição popular",
    bio: [
      "Dona Nicinha do Samba foi sambadeira e matriarca do samba de roda do Recôncavo Baiano, em São Francisco do Conde.",
      "Dedicou-se a transmitir o samba de roda a crianças e jovens, com ações educativas que mantiveram viva a tradição. Foi homenageada pela Secretaria de Cultura da Bahia após sua morte."
    ],
    obras: ["Samba de roda de São Francisco do Conde", "Ações educativas com crianças e jovens"],
    impacto: "É referência da transmissão do samba de roda entre gerações no Recôncavo.",
    estudo: "Pesquise as trajetórias e ações educativas de Dona Nicinha do Samba."
  },
  {
    id: "raimundo-sodre", nome: "Raimundo Sodré", curto: "Cantor e compositor de A Massa",
    cats: ["samba"], mulher: false,
    lugar: "Ipirá, BA, onde nasceu em 23/07/1947.",
    areas: "MPB, samba, composição",
    bio: [
      "Raimundo Sodré é cantor e compositor baiano, nascido em Ipirá, considerado um dos músicos mais importantes da Bahia.",
      "Ficou conhecido nacionalmente ao conquistar o terceiro lugar no Festival da Nova MPB 80 com A Massa, composta com Jorge Portugal. O álbum A Massa, de 1980, vendeu mais de cem mil cópias e rendeu disco de ouro."
    ],
    obras: ["A Massa (1980)", "Festival da Nova MPB 80"],
    impacto: "Levou a música baiana de raiz popular e negra para o cenário nacional da MPB.",
    estudo: "Escute A Massa, de Raimundo Sodré."
  },
  ];
  window.ACERVO = (window.ACERVO || []).concat(mais.filter(x => x.nome && x.cats.length));
})();
