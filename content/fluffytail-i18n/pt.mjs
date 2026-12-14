// Fluffytail legal pages in Portuguese (Brazil): translated from the English in ../fluffytail.mjs.
export default {
  updated: '17 de dezembro de 2026',
  t: {
    locale: 'pt_BR',
    language: 'Idioma',
    game: 'Fluffytail: Esquilo Valente',
    skip: 'Pular para o conteúdo', home: 'Página inicial da Moon Arc Works',
    nav: { game: 'Jogo', privacy: 'Privacidade', terms: 'Termos', support: 'Suporte' },
    foot: { studio: 'Moon Arc Works', contact: 'Contato', label: 'Rodapé' },
    pages: {
      privacy: {
        title: 'Política de Privacidade – Fluffytail: Esquilo Valente | Moon Arc Works',
        desc: 'Fluffytail: Esquilo Valente não coleta nenhum dado pessoal: sem anúncios, sem análises, sem rastreamento, sem contas. O progresso salvo fica no aparelho.',
      },
      terms: {
        title: 'Termos de Uso – Fluffytail: Esquilo Valente | Moon Arc Works',
        desc: 'Termos de uso para pais: a licença, a compra única da Aventura Completa, o Compartilhamento Familiar, reembolsos pela Apple ou pelo Google e seus direitos como consumidor.',
      },
      support: {
        title: 'Suporte – Fluffytail: Esquilo Valente | Moon Arc Works',
        desc: 'Ajuda para pais: restaurar a Aventura Completa, Compartilhamento Familiar, apagar o progresso, idiomas e aparelhos compatíveis com Fluffytail: Esquilo Valente.',
      },
    },
  },
  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Esquilo Valente</p>
  <h1>Política de Privacidade</h1>
  <p class="updated">Última atualização: <time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>Em resumo</h2>
    <ul>
      <li>O jogo <strong>não coleta nenhum dado pessoal</strong> de ninguém, inclusive de crianças.</li>
      <li>Sem anúncios, sem análises, sem rastreamento, sem contas e sem chat. O jogo funciona offline e não envia nada para nós nem para mais ninguém.</li>
      <li>O progresso e os ajustes ficam salvos apenas no seu aparelho (e no seu próprio backup do iCloud ou do Google, se você usar um), e você pode apagá-los a qualquer momento.</li>
      <li>A única compra opcional é feita pela Apple ou pelo Google. Só para isso o jogo se comunica com a App Store ou o Google Play no aparelho. Nunca vemos nenhum dado de pagamento.</li>
    </ul>
  </div>

  <h2>Quem somos e como falar com a gente</h2>
  <p><strong>Fluffytail: Esquilo Valente</strong> (em inglês <span lang="en">Fluffytail: Squirrel Adventure</span>; “o jogo”) é desenvolvido e publicado pela <strong>Moon Arc Works</strong> (“nós”). Os únicos dados pessoais que chegam até nós são os e-mails que você nos envia, e a Moon Arc Works é responsável por eles (o “responsável pelo tratamento” segundo o GDPR, o “<span lang="tr">veri sorumlusu</span>” segundo a KVKK da Turquia). Para qualquer assunto de privacidade, escreva para ${h.mail}.</p>
  <p>Esta política abrange o jogo no iPhone, no iPad e no Android, e estas páginas da web.</p>

  <h2>O que o jogo coleta</h2>
  <p><strong>Nada.</strong> O jogo não coleta, não armazena do nosso lado, não usa, não compartilha e não vende nenhum dado pessoal. Em especial, ele:</p>
  <ul>
    <li>nunca pede nome, idade, data de nascimento, endereço de e-mail, número de telefone, foto, voz ou localização, e não tem nenhum lugar para digitar essas informações;</li>
    <li>não tem contas, login, chat, lista de amigos nem placares, nem qualquer forma de compartilhar algo com outros jogadores;</li>
    <li>não mostra anúncios e não contém software (SDK) de publicidade, análise, relatório de falhas, redes sociais ou rastreamento, de nenhuma empresa;</li>
    <li>não lê o identificador de publicidade (IDFA ou ID de publicidade do Android) nem qualquer outro identificador do aparelho;</li>
    <li>não envia nada para nós nem para mais ninguém, e não existe nenhum servidor nosso com que ele converse. A única conexão dele é com a App Store ou o Google Play no aparelho, para a compra descrita abaixo: quando o jogo abre, para verificar se a Aventura Completa foi comprada e mostrar o preço na sua moeda, e quando um adulto a compra ou restaura. Sem conexão, o jogo funciona do mesmo jeito.</li>
  </ul>

  <h2>O que fica no seu aparelho</h2>
  <p>Para que seu filho possa continuar de onde parou, o jogo salva algumas coisas no próprio espaço privado dele no aparelho:</p>
  <ul>
    <li>o progresso de até três crianças (um jogo salvo para cada uma): capítulos alcançados, bolotas douradas, estrelas, fantasias e adesivos;</li>
    <li>os ajustes: volume da música e dos sons, vibração, controles e idioma;</li>
    <li>se a Aventura Completa está desbloqueada;</li>
    <li>as imagens tiradas no modo foto do jogo. Elas ficam dentro do jogo; não são adicionadas à sua fototeca.</li>
  </ul>
  <p>Nada disso é enviado para nós nem para mais ninguém, e nada disso identifica seu filho.</p>
  <ul>
    <li><strong>iPhone e iPad:</strong> se você usa o Backup do iCloud ou faz backup em um computador, o backup da Apple pode incluir os jogos salvos <strong>e as imagens do modo foto</strong>, na sua própria conta. Nós não temos acesso a ele.</li>
    <li><strong>Android:</strong> se o backup estiver ativado, o backup do Google pode incluir os jogos salvos, os ajustes e se a Aventura Completa está desbloqueada (nunca as fotos), na sua própria Conta do Google. Também não temos acesso a ele.</li>
  </ul>

  <h2>Por quanto tempo os dados ficam guardados e como apagá-los</h2>
  <p>Os jogos salvos ficam no aparelho até você apagá-los. Não guardamos nada sobre você nem sobre seu filho, porque nada chega até nós a partir do jogo.</p>
  <ul>
    <li><strong>Começar de novo:</strong> no menu principal, toque na engrenagem (Ajustes), depois na lixeira (Apagar progresso), e responda à pergunta para adultos. Isso apaga o progresso da criança que está jogando no momento; os outros jogos salvos continuam, e a Aventura Completa continua desbloqueada.</li>
    <li><strong>Apagar tudo:</strong> apague o jogo do aparelho. Isso remove os jogos salvos, os ajustes e as imagens do modo foto. Uma compra nunca se perde: ela fica vinculada ao seu ID Apple ou à sua Conta do Google e pode ser restaurada (veja <a href="${p.support}">Suporte</a>).</li>
  </ul>
  <p>Como o jogo não coleta dados pessoais, não há consentimento a dar nem a retirar. Se você já nos enviou um e-mail, pode pedir a qualquer momento que apaguemos essas mensagens (veja abaixo).</p>

  <h2>Compras</h2>
  <p>Os dois primeiros capítulos podem ser jogados sem comprar. Uma compra opcional e única, a Aventura Completa, desbloqueia o restante. Antes de comprar ou restaurar, aparece uma pergunta para adultos.</p>
  <ul>
    <li>A compra é feita pela App Store da Apple ou pelo Google Play. A Apple ou o Google processam o pagamento de acordo com as próprias políticas de privacidade (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=pt">Google</a>).</li>
    <li>Para isso, o jogo contém os componentes de compra da Apple e do Google, por meio de um plugin de código aberto. Eles se comunicam apenas com a loja: quando o jogo abre (para verificar a compra e buscar o preço) e ao comprar ou restaurar.</li>
    <li><strong>Android:</strong> a biblioteca de compras do Google (Google Play Billing) solicita por conta própria a permissão de acesso à internet. O Google pode receber diagnósticos técnicos sobre o funcionamento dessa biblioteca, de acordo com a própria política de privacidade do Google. Essas informações vão para o Google, nunca para nós.</li>
    <li>Nunca vemos seu nome, sua conta, seu cartão nem qualquer outro dado de pagamento. O jogo só fica sabendo, pela loja no aparelho, se a Aventura Completa foi comprada e qual é o preço. A Apple e o Google nos enviam relatórios de vendas que não identificam você.</li>
  </ul>

  <h2>Terceiros</h2>
  <p>Não compartilhamos, vendemos nem alugamos nenhum dado, e nenhum dado sobre você ou seu filho vai do jogo para nós ou para qualquer outro terceiro. O jogo é feito com o motor de código aberto Godot, que não envia nada. Se isso mudar algum dia, qualquer parceiro terá de proteger os dados pelo menos tanto quanto exigem esta política e as regras da Apple e do Google para apps infantis, e antes atualizaremos esta política e os rótulos de privacidade das lojas.</p>
  <p>Se você ativou o compartilhamento com desenvolvedores de apps nos ajustes do aparelho, a Apple ou o Google podem nos mostrar relatórios anônimos de falhas e desempenho (por exemplo, o modelo do aparelho, a versão do sistema e o ponto em que o jogo parou). A Apple e o Google coletam esses dados de acordo com as próprias políticas; eles não identificam você nem seu filho, e só os usamos para corrigir erros. Você pode desativar isso a qualquer momento: no iPhone e no iPad em Ajustes › Privacidade e Segurança › Análise e Melhorias, e no Android nas configurações de uso e diagnóstico do aparelho.</p>

  <h2>Privacidade das crianças</h2>
  <p>Fluffytail foi feito para crianças de 6 a 8 anos e é destinado à categoria Infantil da App Store e ao programa Famílias do Google Play. Seguimos a Lei de Proteção da Privacidade Online das Crianças dos EUA (COPPA), as regras do GDPR da UE e do Reino Unido sobre dados de crianças e leis semelhantes, como a KVKK da Turquia. Como o jogo não coleta informações pessoais, ele nunca precisa pedir dados pessoais nem consentimento a uma criança ou aos pais.</p>
  <p>Uma criança não consegue digitar dados pessoais, compartilhar imagens, conversar com outros jogadores nem sair do jogo tocando em um link. Comprar, restaurar uma compra, apagar o progresso e tudo o que leva para fora do jogo (inclusive esta política e a página de avaliação da loja) ficam protegidos por uma pergunta feita para adultos.</p>

  <h2>Se você nos escrever</h2>
  <p><strong>O quê:</strong> seu endereço de e-mail e o que você escrever.<br><strong>Por quê e base legal:</strong> para responder a você (GDPR, art. 6(1)(b) e (f); KVKK, art. 5(2)(c) e (f)).</p>
  <p>Usamos esses dados apenas para responder a você; nunca incluímos você em uma lista de e-mails nem compartilhamos sua mensagem. Nossos e-mails chegam até nós por meio dos nossos provedores: Cloudflare, Inc. (EUA), que encaminha as mensagens enviadas ao nosso endereço, e Google (EUA, Irlanda), que hospeda a caixa de entrada, cada um de acordo com a própria política de privacidade. Isso significa que seu e-mail é transferido para fora da Turquia e do EEE, para os EUA. A partir da Turquia, a transferência é necessária para atender ao seu pedido (KVKK, art. 9(6)(b)). A partir do EEE e do Reino Unido, ela se baseia na decisão de adequação da Estrutura de Privacidade de Dados UE-EUA ou nas cláusulas contratuais-padrão da UE.</p>
  <p>Apagamos as conversas de suporte quando elas não são mais necessárias, no máximo 12 meses após a última mensagem, e antes, se você pedir. <strong>Se você é criança, peça a um adulto para escrever para nós por você.</strong></p>

  <h2>Seus direitos</h2>
  <p>Dependendo de onde você mora (por exemplo, pelo GDPR, pelo GDPR do Reino Unido, pela KVKK, pela COPPA ou por leis estaduais dos EUA), você (ou, em nome do seu filho, o pai, a mãe ou o responsável legal dele) pode perguntar se tratamos dados pessoais sobre você, para quê e quem os recebe; pedir que sejam corrigidos ou apagados, ou que o tratamento seja limitado; se opor ao uso deles; pedir uma cópia; e pedir indenização se um tratamento ilegal tiver causado danos a você.</p>
  <p>Para o jogo, a resposta é simples: não guardamos nenhum. Para os e-mails que você nos enviou, escreva para ${h.mail} e responderemos <strong>em até 30 dias</strong>, sem custo.</p>
  <p><strong>Reclamações:</strong></p>
  <ul>
    <li>No EEE: à autoridade de proteção de dados do país onde você mora ou trabalha (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">lista</a>).</li>
    <li>No Reino Unido: ao <a href="https://ico.org.uk">ICO</a>.</li>
    <li>Nos EUA: à Comissão Federal de Comércio (FTC) ou ao procurador-geral do seu estado.</li>
    <li>Na Turquia: primeiro você deve fazer o pedido a nós (KVKK, art. 13). Se recusarmos, se você achar nossa resposta insuficiente ou se não respondermos em 30 dias, você pode apresentar uma reclamação ao <a href="https://www.kvkk.gov.tr">Conselho de Proteção de Dados Pessoais</a> em até 30 dias depois de tomar conhecimento da nossa resposta e, em qualquer caso, em até 60 dias depois do seu pedido (KVKK, art. 14).</li>
  </ul>

  <h2>Segurança</h2>
  <p>Os jogos salvos ficam no espaço privado do jogo, que o sistema operacional protege dos outros apps. Os pagamentos passam pelos sistemas seguros da própria Apple e do próprio Google, e nossos e-mails trafegam por conexões criptografadas.</p>

  <h2>Estas páginas da web</h2>
  <p>moonarcworks.com não usa cookies, ferramentas de análise nem rastreadores. O site é hospedado no GitHub Pages (GitHub, Inc., EUA) e entregue pela Cloudflare; como qualquer servidor web, eles podem manter registros técnicos de curta duração, como endereços IP, para manter o site seguro e funcionando. Nossas páginas lembram algumas escolhas, como o idioma que você escolheu, no seu próprio navegador; essas informações nunca saem do seu aparelho.</p>

  <h2>Mudanças nesta política</h2>
  <p>Se mudarmos esta política, atualizaremos esta página e a data no topo. Se algum dia quiséssemos que o jogo coletasse algum dado, mudaríamos esta política e os rótulos de privacidade das lojas antes que essa atualização chegasse até você, e pediríamos o consentimento verificável dos pais sempre que a lei exigir.</p>

  <h2>Contato</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,
  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Esquilo Valente</p>
  <h1>Termos de Uso</h1>
  <p class="updated">Última atualização: <time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">Estes termos são para pais, mães e responsáveis.</p>

  <h2>Quem oferece o jogo</h2>
  <p><strong>Fluffytail: Esquilo Valente</strong> (“o jogo”) é desenvolvido e publicado pela <strong>Moon Arc Works</strong> (“nós”). Para qualquer dúvida: ${h.mail}.</p>
  <p>Ao baixar o jogo ou deixar seu filho jogar, você concorda com estes termos. Se você baixou o jogo na App Store, o <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Contrato de Licença de Usuário Final Padrão</a> da Apple também se aplica, e estes termos o complementam. A <a href="${p.privacy}">Política de Privacidade</a> explica que o jogo não coleta nenhum dado pessoal.</p>

  <h2>Licença de uso</h2>
  <p>Concedemos a você uma licença pessoal, intransferível e não exclusiva para que sua família jogue o jogo nos seus aparelhos, para fins pessoais e não comerciais. O código, os personagens, as ilustrações, as músicas e os textos do jogo pertencem a nós. Não copie, modifique, faça engenharia reversa nem revenda o jogo, exceto quando a lei permitir expressamente. Os componentes de código aberto e as fontes do jogo seguem as próprias licenças, listadas na página Ajustes › Licenças do jogo.</p>

  <h2>Os primeiros capítulos e a Aventura Completa</h2>
  <ul>
    <li>Os dois primeiros capítulos podem ser jogados sem comprar. Não há anúncios nem assinatura.</li>
    <li>A <strong>Aventura Completa</strong> é uma compra opcional e única que desbloqueia os capítulos restantes. O preço aparece na loja, na sua moeda, antes da compra. O pagamento é cobrado na sua conta da Apple ou do Google quando você confirma a compra.</li>
    <li>Comprar e restaurar ficam protegidos por uma pergunta feita para adultos. Você também pode ativar o Pedir para Comprar da Apple ou as aprovações do Google Family Link.</li>
    <li>A compra fica vinculada ao seu ID Apple ou à sua Conta do Google e pode ser restaurada em um aparelho novo. No iPhone e no iPad, ela pode ser compartilhada com sua família pelo Compartilhamento Familiar da Apple.</li>
    <li>As compras são feitas com a Apple ou o Google. <strong>Pedidos de reembolso e de arrependimento</strong> são feitos por meio deles, de acordo com as regras deles e a lei: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=pt">Google Play</a>. Se algo der errado, escreva para nós que a gente ajuda.</li>
  </ul>

  <h2>Atualizações e disponibilidade</h2>
  <p>Trabalhamos para manter o jogo funcionando bem, mas não podemos prometer que ele será livre de erros. As atualizações podem adicionar ou mudar conteúdo. Não vamos retirar conteúdo de uma Aventura Completa que você comprou. O jogo funciona offline; só comprar e restaurar precisam de conexão com a loja.</p>

  <h2>Responsabilidade</h2>
  <p>Na medida permitida pela lei, o jogo é fornecido “no estado em que se encontra”. Na medida permitida pela lei, não nos responsabilizamos por perdas indiretas decorrentes do uso do jogo. Esse limite não se aplica a danos que causarmos intencionalmente ou por negligência grave, a danos à vida ou à saúde, nem a qualquer outra responsabilidade que a lei não nos permita limitar. Fique de olho no tempo de tela e no ambiente ao redor do seu filho enquanto ele joga.</p>

  <h2>Seus direitos como consumidor</h2>
  <p><strong>Nada nestes termos elimina ou limita os direitos que você tem como consumidor por lei.</strong></p>

  <h2>Lei aplicável</h2>
  <p>Estes termos são regidos pelas leis da República da Turquia. Se você for consumidor, as regras obrigatórias de proteção ao consumidor do país onde você mora continuam valendo, e você pode recorrer aos tribunais do seu próprio país. Na Turquia, você também pode recorrer às comissões de arbitragem de consumo e aos tribunais do consumidor. Se algo der errado, escreva primeiro para nós; a maioria dos problemas se resolve rápido assim.</p>

  <h2>Mudanças nestes termos</h2>
  <p>Podemos atualizar estes termos. A data no topo mostra a versão mais recente. Se você continuar usando o jogo depois de uma mudança, você aceita a nova versão.</p>

  <h2>Contato</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,
  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Esquilo Valente</p>
  <h1>Suporte</h1>
  <p class="lead">Precisa de ajuda? Escreva para nós; lemos todas as mensagens e costumamos responder em poucos dias.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">Ajuda muito se você contar qual é o seu aparelho (por exemplo, iPhone 13 ou Galaxy Tab A8), a versão do sistema e o que aconteceu. Por favor, não envie dados pessoais de que não precisamos. Se você é criança, peça a um adulto para escrever por você.</p>

  <h2>Perguntas dos pais</h2>

  <details>
    <summary>Como restauro a Aventura Completa?</summary>
    <div>
      <p>O jogo consulta a loja quando abre, então, em um aparelho novo ou depois de reinstalar, a Aventura Completa normalmente volta sozinha. Se não voltar:</p>
      <ol>
        <li>Confira se o aparelho está conectado ao mesmo ID Apple ou à mesma Conta do Google que fez a compra, e se está com internet.</li>
        <li>Abra o jogo, toque na engrenagem do menu principal (Ajustes) e depois na seta circular (Restaurar compra).</li>
        <li>Responda à pergunta para adultos.</li>
      </ol>
      <p>Continua bloqueada? Escreva para nós com a data do recibo da loja (sem dados do cartão, por favor).</p>
    </div>
  </details>

  <details>
    <summary>A família toda pode usar uma única compra?</summary>
    <div>
      <p><strong>iPhone e iPad:</strong> sim. A Aventura Completa é compatível com o Compartilhamento Familiar da Apple, então os membros do seu grupo de Compartilhamento Familiar podem restaurá-la nos próprios aparelhos, com o próprio ID Apple, desde que o compartilhamento de compras esteja ativado.</p>
      <p><strong>Android:</strong> o Google Play não compartilha compras no app pela Biblioteca da família. A compra funciona em todos os aparelhos Android conectados à Conta do Google que a fez.</p>
    </div>
  </details>

  <details>
    <summary>O que a Aventura Completa inclui? Tem assinatura?</summary>
    <div>
      <p>Os dois primeiros capítulos podem ser jogados sem comprar. Uma única compra, paga uma só vez, desbloqueia a Aventura Completa: os capítulos 3 a 16, com a Terra do Inverno, a ilha, a cidade e a Lua. Não há assinatura nem mais nada para comprar. O preço aparece na loja na sua moeda, e o pagamento é cobrado na sua conta da Apple ou do Google.</p>
    </div>
  </details>

  <details>
    <summary>Como evito que meu filho compre algo sem querer?</summary>
    <div>
      <p>Antes de cada compra e de cada restauração aparece uma pergunta para adultos (uma multiplicação). Você também pode ativar o Pedir para Comprar (Compartilhamento Familiar da Apple) ou as aprovações de compra no Google Family Link, ou exigir uma senha para compras nos ajustes da App Store ou do Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Como peço reembolso?</summary>
    <div>
      <p>Os pagamentos são feitos à Apple ou ao Google, então são eles que cuidam dos reembolsos: no iPhone e no iPad em <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>, no Android pelo histórico de pedidos do Google Play (<a href="https://support.google.com/googleplay/answer/2479637?hl=pt">ajuda do Google sobre reembolsos</a>). Nós mesmos não conseguimos reembolsar compras, mas ajudamos com prazer se algo deu errado.</p>
    </div>
  </details>

  <details>
    <summary>Como apago o progresso e começo de novo?</summary>
    <div>
      <p>No menu principal, toque na engrenagem (Ajustes), depois na lixeira (Apagar progresso), e responda à pergunta para adultos. Só o progresso da criança que está jogando no momento é apagado, e o jogo dela recomeça do início. Os outros jogos salvos e a Aventura Completa continuam. Apagar o jogo do aparelho remove tudo o que ele salvou.</p>
    </div>
  </details>

  <details>
    <summary>Cada irmão pode ter o seu próprio jogo?</summary>
    <div>
      <p>Sim. Há três jogos salvos, um para cada criança, que aparecem como três rostinhos. Toque no rostinho no canto superior esquerdo do menu principal e escolha quem vai jogar. Cada criança mantém o próprio progresso e as próprias estrelas; a Aventura Completa, os ajustes e as fotos são compartilhados pela família.</p>
    </div>
  </details>

  <details>
    <summary>Dá para jogar com controle?</summary>
    <div>
      <p>Sim. Conecte um controle e jogue: o analógico esquerdo serve para correr, o A para pular, o X para girar o rabo, o analógico direito para virar a câmera e o Start para pausar. Os botões na tela somem enquanto o controle está em uso e voltam quando você toca na tela. Algumas telas, como a pergunta para adultos, ainda precisam de um toque.</p>
    </div>
  </details>

  <details>
    <summary>Precisa de internet?</summary>
    <div>
      <p>Não. O jogo funciona totalmente offline, no avião ou no carro. Só para comprar ou restaurar a Aventura Completa é preciso conexão com a App Store ou o Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Em quais idiomas o jogo está?</summary>
    <div>
      <p>Em 39 idiomas. O jogo abre no idioma do seu aparelho; para mudar, toque na engrenagem (Ajustes) e depois no globo.</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>Em quais aparelhos funciona?</summary>
    <div>
      <ul>
        <li><strong>iPhone e iPad</strong> com iOS ou iPadOS 17 ou mais recente.</li>
        <li>Celulares e tablets <strong>Android</strong> com Android 10 ou mais recente e processador de 64 bits.</li>
      </ul>
      <p>É um jogo em 3D, então roda com mais fluidez em aparelhos mais novos. Ele é jogado na horizontal.</p>
    </div>
  </details>

  <details>
    <summary>Tem anúncios? O jogo coleta dados?</summary>
    <div>
      <p>Sem anúncios, sem rastreamento, sem contas e sem chat, e o jogo não coleta nenhum dado pessoal. O progresso salvo fica no aparelho. Leia a <a href="${p.privacy}">política de privacidade</a> completa.</p>
    </div>
  </details>

  <details>
    <summary>Meu filho empacou. E agora?</summary>
    <div>
      <p>Se um quebra-cabeça demorar demais, um passarinho azul aparece voando para mostrar o caminho, e uma seta na tela sempre aponta para o próximo objetivo. Ficar sem corações também não tem problema: o jogo continua a partir do último checkpoint.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">Sobre o jogo</a>
    <a class="btn btn-ghost" href="${p.privacy}">Política de privacidade</a>
  </div>`,
};
