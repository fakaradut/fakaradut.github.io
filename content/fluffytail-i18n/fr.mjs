// Fluffytail legal pages in French: translated from the English in ../fluffytail.mjs.
export default {
  updated: '17 décembre 2026',
  t: {
    locale: 'fr_FR',
    language: 'Langue',
    game: 'Fluffytail: Écureuil intrépide',
    skip: 'Aller au contenu', home: 'Accueil Moon Arc Works',
    nav: { game: 'Jeu', privacy: 'Confidentialité', terms: 'Conditions', support: 'Assistance' },
    foot: { studio: 'Moon Arc Works', contact: 'Contact', label: 'Pied de page' },
    pages: {
      privacy: {
        title: 'Politique de confidentialité – Fluffytail: Écureuil intrépide | Moon Arc Works',
        desc: 'Fluffytail: Écureuil intrépide ne collecte aucune donnée personnelle : pas de publicité, pas d’outils d’analyse, pas de pistage, pas de compte. Les parties enregistrées restent sur l’appareil.',
      },
      terms: {
        title: 'Conditions d’utilisation – Fluffytail: Écureuil intrépide | Moon Arc Works',
        desc: 'Conditions d’utilisation pour les parents : la licence, l’achat unique de l’Aventure complète, le Partage familial, les remboursements via Apple ou Google, et vos droits de consommateur.',
      },
      support: {
        title: 'Assistance – Fluffytail: Écureuil intrépide | Moon Arc Works',
        desc: 'Aide pour les parents : restaurer l’Aventure complète, Partage familial, effacer la partie, langues et appareils compatibles de Fluffytail: Écureuil intrépide.',
      },
    },
  },
  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Écureuil intrépide</p>
  <h1>Politique de confidentialité</h1>
  <p class="updated">Dernière mise à jour : <time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>En bref</h2>
    <ul>
      <li>Le jeu ne collecte <strong>aucune donnée personnelle</strong>, auprès de qui que ce soit, enfants compris.</li>
      <li>Pas de publicité, pas d'outils d'analyse, pas de pistage, pas de compte et pas de chat. Le jeu fonctionne hors ligne et n'envoie rien, ni à nous ni à personne d'autre.</li>
      <li>La progression et les réglages sont enregistrés uniquement sur votre appareil (et dans votre propre sauvegarde iCloud ou Google, si vous en utilisez une), et vous pouvez les effacer à tout moment.</li>
      <li>Le seul achat, facultatif, est géré par Apple ou Google. C'est uniquement pour cela que le jeu communique avec l'App Store ou Google Play sur l'appareil. Nous ne voyons jamais vos informations de paiement.</li>
    </ul>
  </div>

  <h2>Qui sommes-nous et comment nous joindre</h2>
  <p><strong>Fluffytail: Écureuil intrépide</strong> (en anglais <span lang="en">Fluffytail: Squirrel Adventure</span> ; « le jeu ») est développé et publié par <strong>Moon Arc Works</strong> (« nous »). Les seules données personnelles qui nous parviennent sont les e-mails que vous nous envoyez, et Moon Arc Works en est responsable (le « responsable du traitement » au sens du RGPD, le « <span lang="tr">veri sorumlusu</span> » au sens de la KVKK turque). Pour toute question sur la confidentialité, écrivez à ${h.mail}.</p>
  <p>Cette politique couvre le jeu sur iPhone, iPad et Android, ainsi que ces pages web.</p>

  <h2>Ce que le jeu collecte</h2>
  <p><strong>Rien.</strong> Le jeu ne collecte, ne conserve de notre côté, n'utilise, ne partage ni ne vend aucune donnée personnelle. En particulier, il :</p>
  <ul>
    <li>ne demande jamais de nom, d'âge, de date de naissance, d'adresse e-mail, de numéro de téléphone, de photo, de voix ni de localisation, et n'a aucun endroit où les saisir ;</li>
    <li>n'a ni compte, ni connexion, ni chat, ni liste d'amis, ni classement, ni aucun moyen de partager quoi que ce soit avec d'autres joueurs ;</li>
    <li>n'affiche aucune publicité et ne contient aucun logiciel (SDK) de publicité, d'analyse, de rapport de plantage, de réseau social ou de pistage, de qui que ce soit ;</li>
    <li>ne lit pas l'identifiant publicitaire (IDFA ou identifiant publicitaire Android) ni aucun autre identifiant de l'appareil ;</li>
    <li>n'envoie rien, ni à nous ni à personne d'autre, et n'a aucun serveur à nous avec lequel communiquer. Sa seule connexion se fait avec l'App Store ou Google Play sur l'appareil, pour l'achat décrit plus bas : au lancement du jeu, pour vérifier si l'Aventure complète a été achetée et afficher son prix dans votre devise, et lorsqu'un adulte l'achète ou la restaure. Sans connexion, le jeu fonctionne exactement de la même façon.</li>
  </ul>

  <h2>Ce qui reste sur votre appareil</h2>
  <p>Pour que votre enfant puisse reprendre là où il s'était arrêté, le jeu enregistre quelques éléments dans son propre espace privé sur l'appareil :</p>
  <ul>
    <li>la progression de trois enfants au maximum (une sauvegarde chacun) : chapitres atteints, glands dorés, étoiles, costumes et autocollants ;</li>
    <li>les réglages : volume de la musique et des sons, vibrations, commandes et langue ;</li>
    <li>si l'Aventure complète est débloquée ou non ;</li>
    <li>les images prises avec le mode photo du jeu. Elles restent dans le jeu ; elles ne sont pas ajoutées à votre photothèque.</li>
  </ul>
  <p>Rien de tout cela n'est envoyé, ni à nous ni à personne d'autre, et rien de tout cela ne permet d'identifier votre enfant.</p>
  <ul>
    <li><strong>iPhone et iPad :</strong> si vous utilisez la Sauvegarde iCloud ou sauvegardez sur un ordinateur, la sauvegarde d'Apple peut inclure les parties enregistrées du jeu <strong>et les images du mode photo</strong>, dans votre propre compte. Nous n'y avons pas accès.</li>
    <li><strong>Android :</strong> si la sauvegarde est activée, la sauvegarde de Google peut inclure les parties enregistrées, les réglages et l'information indiquant si l'Aventure complète est débloquée (jamais les photos), dans votre propre compte Google. Nous n'y avons pas accès non plus.</li>
  </ul>

  <h2>Durée de conservation et suppression des données</h2>
  <p>Les parties enregistrées restent sur l'appareil jusqu'à ce que vous les effaciez. Nous ne conservons rien sur vous ni sur votre enfant, car rien ne nous parvient depuis le jeu.</p>
  <ul>
    <li><strong>Recommencer :</strong> dans le menu principal, touchez la roue dentée (Réglages), puis la corbeille (Effacer la partie), et répondez à la question pour les grands. Cela efface la progression de l'enfant qui joue en ce moment ; les autres parties restent, et l'Aventure complète reste débloquée.</li>
    <li><strong>Tout effacer :</strong> supprimez le jeu de l'appareil. Cela efface les parties enregistrées, les réglages et les éventuelles images du mode photo. Un achat n'est jamais perdu : il reste lié à votre identifiant Apple ou à votre compte Google et peut être restauré (voir <a href="${p.support}">Assistance</a>).</li>
  </ul>
  <p>Comme le jeu ne collecte aucune donnée personnelle, il n'y a aucun consentement à donner ni à retirer. Si vous nous avez déjà écrit par e-mail, vous pouvez nous demander à tout moment d'effacer ces messages (voir plus bas).</p>

  <h2>Achats</h2>
  <p>Les deux premiers chapitres se jouent sans achat. Un achat unique et facultatif, l'Aventure complète, débloque la suite. Avant de l'acheter ou de la restaurer, une question pour les grands s'affiche.</p>
  <ul>
    <li>L'achat se fait sur l'App Store d'Apple ou sur Google Play. Apple ou Google traitent le paiement selon leurs propres politiques de confidentialité (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=fr">Google</a>).</li>
    <li>Pour cela, le jeu intègre les composants d'achat d'Apple et de Google, par le biais d'un plug-in open source. Ils communiquent uniquement avec la boutique : au lancement du jeu (pour vérifier l'achat et obtenir son prix) et lors d'un achat ou d'une restauration.</li>
    <li><strong>Android :</strong> la bibliothèque d'achat de Google (Google Play Billing) demande elle-même l'autorisation d'accès à Internet. Google peut recevoir des diagnostics techniques sur le fonctionnement de cette bibliothèque, selon sa propre politique de confidentialité. Ces informations vont à Google, jamais à nous.</li>
    <li>Nous ne voyons jamais votre nom, votre compte, votre carte ni aucune autre information de paiement. Le jeu apprend seulement, auprès de la boutique sur l'appareil, si l'Aventure complète a été achetée, et son prix. Apple et Google nous envoient des rapports de ventes qui ne vous identifient pas.</li>
  </ul>

  <h2>Tiers</h2>
  <p>Nous ne partageons, ne vendons ni ne louons aucune donnée, et aucune donnée vous concernant, vous ou votre enfant, ne passe du jeu vers nous ni vers aucun autre tiers. Le jeu est réalisé avec le moteur open source Godot, qui n'envoie rien. Si cela devait changer un jour, tout partenaire devrait protéger les données au moins aussi bien que l'exigent cette politique et les règles d'Apple et de Google pour les applications destinées aux enfants, et nous mettrions d'abord à jour cette politique et les étiquettes de confidentialité des boutiques.</p>
  <p>Si vous avez activé le partage avec les développeurs d'apps dans les réglages de votre appareil, Apple ou Google peuvent nous montrer des rapports anonymes de plantage et de performances (par exemple le modèle de l'appareil, la version du système et l'endroit où le jeu s'est arrêté). Apple et Google les collectent selon leurs propres politiques ; ils ne vous identifient pas, ni vous ni votre enfant, et nous ne les utilisons que pour corriger des bugs. Vous pouvez désactiver ce partage à tout moment : sur iPhone et iPad dans Réglages › Confidentialité et sécurité › Analyses et améliorations, et sur Android dans les paramètres d'utilisation et de diagnostic de votre appareil.</p>

  <h2>Confidentialité des enfants</h2>
  <p>Fluffytail est conçu pour les enfants de 6 à 8 ans et destiné à la catégorie Enfants de l'App Store et au programme Familles de Google Play. Nous respectons la loi américaine sur la protection de la vie privée des enfants en ligne (COPPA), les règles du RGPD de l'UE et du RGPD britannique relatives aux données des enfants, ainsi que des lois similaires comme la KVKK turque. Comme le jeu ne collecte aucune information personnelle, il n'a jamais besoin de demander des informations personnelles ou un consentement à un enfant ou à un parent.</p>
  <p>Un enfant ne peut pas saisir d'informations personnelles, partager des images, parler à d'autres joueurs ni quitter le jeu en touchant un lien. L'achat, la restauration d'un achat, l'effacement de la partie et tout ce qui mène hors du jeu (y compris cette politique et la page d'évaluation de la boutique) se trouvent derrière une question destinée aux adultes.</p>

  <h2>Si vous nous écrivez</h2>
  <p><strong>Quoi :</strong> votre adresse e-mail et ce que vous écrivez.<br><strong>Pourquoi et sur quelle base juridique :</strong> pour vous répondre (RGPD, art. 6(1)(b) et (f) ; KVKK, art. 5(2)(c) et (f)).</p>
  <p>Nous les utilisons uniquement pour vous répondre ; nous ne vous ajoutons jamais à une liste de diffusion et ne partageons jamais votre message. Nos e-mails nous parviennent par l'intermédiaire de nos prestataires : Cloudflare, Inc. (États-Unis), qui transfère le courrier envoyé à notre adresse, et Google (États-Unis, Irlande), qui héberge la boîte de réception, chacun selon sa propre politique de confidentialité. Votre e-mail est donc transféré hors de Turquie et de l'EEE, vers les États-Unis. Depuis la Turquie, ce transfert est nécessaire pour répondre à votre demande (KVKK, art. 9(6)(b)). Depuis l'EEE et le Royaume-Uni, il repose sur la décision d'adéquation relative au cadre de protection des données UE-États-Unis ou sur les clauses contractuelles types de l'UE.</p>
  <p>Nous effaçons les échanges avec l'assistance lorsqu'ils ne sont plus nécessaires, au plus tard 12 mois après le dernier message, et plus tôt si vous le demandez. <strong>Les enfants : demandez s'il vous plaît à un grand de nous écrire à votre place.</strong></p>

  <h2>Vos droits</h2>
  <p>Selon l'endroit où vous vivez (par exemple en vertu du RGPD, du RGPD britannique, de la KVKK, de la COPPA ou de lois d'États américains), vous, ou le parent ou tuteur de votre enfant, pouvez demander si nous traitons des données personnelles vous concernant, pourquoi et qui les reçoit ; les faire rectifier ou effacer, ou en faire limiter le traitement ; vous opposer à leur utilisation ; en demander une copie ; et demander réparation si un traitement illicite vous a causé un préjudice.</p>
  <p>Pour le jeu, la réponse est simple : nous n'en détenons aucune. Pour les e-mails que vous nous avez envoyés, écrivez à ${h.mail} et nous vous répondrons <strong>sous 30 jours</strong>, gratuitement.</p>
  <p><strong>Réclamations :</strong></p>
  <ul>
    <li>Dans l'EEE : auprès de l'autorité de protection des données du pays où vous vivez ou travaillez (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">liste</a>).</li>
    <li>Au Royaume-Uni : auprès de l'<a href="https://ico.org.uk">ICO</a>.</li>
    <li>Aux États-Unis : auprès de la Federal Trade Commission (FTC) ou du procureur général de votre État.</li>
    <li>En Turquie : vous devez d'abord vous adresser à nous (KVKK, art. 13). Si nous refusons, si vous jugez notre réponse insuffisante ou si nous ne répondons pas sous 30 jours, vous pouvez saisir le <a href="https://www.kvkk.gov.tr">Conseil de protection des données personnelles</a> dans les 30 jours suivant la date à laquelle vous avez pris connaissance de notre réponse, et en tout état de cause dans les 60 jours suivant votre demande (KVKK, art. 14).</li>
  </ul>

  <h2>Sécurité</h2>
  <p>Les parties enregistrées sont conservées dans l'espace privé du jeu, que le système d'exploitation protège des autres apps. Les paiements passent par les systèmes sécurisés d'Apple et de Google, et nos e-mails circulent par des connexions chiffrées.</p>

  <h2>Ces pages web</h2>
  <p>moonarcworks.com n'utilise ni cookies, ni outils d'analyse, ni traceurs. Le site est hébergé sur GitHub Pages (GitHub, Inc., États-Unis) et diffusé via Cloudflare ; comme tout serveur web, ils peuvent conserver des journaux techniques de courte durée, comme les adresses IP, pour assurer la sécurité et le bon fonctionnement du site. Nos pages mémorisent quelques choix, comme la langue que vous avez sélectionnée, dans votre propre navigateur ; ces informations ne quittent jamais votre appareil.</p>

  <h2>Modifications de cette politique</h2>
  <p>Si nous modifions cette politique, nous mettrons à jour cette page et la date indiquée en haut. Si nous voulions un jour que le jeu collecte des données, nous modifierions cette politique et les étiquettes de confidentialité des boutiques avant que cette mise à jour ne vous parvienne, et nous demanderions le consentement vérifiable d'un parent partout où la loi l'exige.</p>

  <h2>Contact</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,
  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Écureuil intrépide</p>
  <h1>Conditions d'utilisation</h1>
  <p class="updated">Dernière mise à jour : <time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">Ces conditions s'adressent aux parents et aux tuteurs.</p>

  <h2>Qui fournit le jeu</h2>
  <p><strong>Fluffytail: Écureuil intrépide</strong> (« le jeu ») est développé et publié par <strong>Moon Arc Works</strong> (« nous »). Pour toute question : ${h.mail}.</p>
  <p>En téléchargeant le jeu ou en laissant votre enfant y jouer, vous acceptez ces conditions. Si vous avez téléchargé le jeu sur l'App Store, le <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Contrat de licence utilisateur final standard</a> d'Apple s'applique également, et ces conditions le complètent. La <a href="${p.privacy}">Politique de confidentialité</a> explique que le jeu ne collecte aucune donnée personnelle.</p>

  <h2>Licence d'utilisation</h2>
  <p>Nous vous accordons une licence personnelle, non transférable et non exclusive permettant à votre famille de jouer au jeu sur vos appareils, à des fins personnelles et non commerciales. Le code, les personnages, les illustrations, la musique et les textes du jeu nous appartiennent. Vous ne pouvez pas copier, modifier, faire de l'ingénierie inverse sur le jeu ni le revendre, sauf là où la loi l'autorise expressément. Les composants open source et les polices du jeu sont soumis à leurs propres licences, dont la liste figure sur la page Réglages › Licences du jeu.</p>

  <h2>Les premiers chapitres et l'Aventure complète</h2>
  <ul>
    <li>Les deux premiers chapitres se jouent sans achat. Il n'y a ni publicité ni abonnement.</li>
    <li>L'<strong>Aventure complète</strong> est un achat unique et facultatif qui débloque les chapitres restants. Son prix est affiché dans la boutique, dans votre devise, avant l'achat. Le paiement est débité de votre compte Apple ou Google lorsque vous confirmez l'achat.</li>
    <li>L'achat et la restauration se trouvent derrière une question destinée aux adultes. Vous pouvez aussi activer l'Autorisation d'achat d'Apple ou les approbations de Google Family Link.</li>
    <li>L'achat reste lié à votre identifiant Apple ou à votre compte Google et peut être restauré sur un nouvel appareil. Sur iPhone et iPad, il peut être partagé avec votre famille grâce au Partage familial d'Apple.</li>
    <li>Les achats se font auprès d'Apple ou de Google. Les <strong>demandes de remboursement et de rétractation</strong> passent par eux, selon leurs règles et la loi : <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=fr">Google Play</a>. En cas de problème, écrivez-nous et nous vous aiderons.</li>
  </ul>

  <h2>Mises à jour et disponibilité</h2>
  <p>Nous faisons en sorte que le jeu fonctionne bien, mais nous ne pouvons pas garantir qu'il soit exempt d'erreurs. Les mises à jour peuvent ajouter ou modifier du contenu. Nous ne retirerons pas le contenu d'une Aventure complète que vous avez achetée. Le jeu fonctionne hors ligne ; seuls l'achat et la restauration nécessitent une connexion à la boutique.</p>

  <h2>Responsabilité</h2>
  <p>Dans la mesure permise par la loi, le jeu est fourni « en l'état ». Dans la mesure permise par la loi, nous ne sommes pas responsables des pertes indirectes résultant de l'utilisation du jeu. Cette limitation ne s'applique pas aux dommages que nous causons intentionnellement ou par négligence grave, aux atteintes à la vie ou à la santé, ni à toute autre responsabilité que la loi ne nous permet pas de limiter. Veillez au temps d'écran et à l'environnement de votre enfant pendant qu'il joue.</p>

  <h2>Vos droits de consommateur</h2>
  <p><strong>Rien dans ces conditions ne supprime ni ne limite les droits que la loi vous accorde en tant que consommateur.</strong></p>

  <h2>Droit applicable</h2>
  <p>Ces conditions sont régies par le droit de la République de Turquie. Si vous êtes un consommateur, les règles impératives de protection des consommateurs du pays où vous vivez continuent de s'appliquer, et vous pouvez saisir les tribunaux de votre propre pays. En Turquie, vous pouvez aussi vous adresser aux commissions d'arbitrage des consommateurs et aux tribunaux de la consommation. En cas de problème, écrivez-nous d'abord ; la plupart des problèmes se règlent rapidement ainsi.</p>

  <h2>Modifications de ces conditions</h2>
  <p>Nous pouvons mettre à jour ces conditions. La date indiquée en haut correspond à la dernière version. Si vous continuez à utiliser le jeu après une modification, vous acceptez la nouvelle version.</p>

  <h2>Contact</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,
  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Écureuil intrépide</p>
  <h1>Assistance</h1>
  <p class="lead">Besoin d'un coup de main ? Écrivez-nous : nous lisons chaque message et répondons généralement en quelques jours.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">Pour nous aider, indiquez-nous votre appareil (par exemple iPhone 13 ou Galaxy Tab A8), la version de son système et ce qui s'est passé. Merci de ne pas nous envoyer de données personnelles dont nous n'avons pas besoin. Les enfants : demandez à un grand d'écrire pour vous.</p>

  <h2>Les questions des parents</h2>

  <details>
    <summary>Comment restaurer l'Aventure complète ?</summary>
    <div>
      <p>Le jeu consulte la boutique à son lancement : sur un nouvel appareil ou après une réinstallation, l'Aventure complète revient donc généralement d'elle-même. Sinon :</p>
      <ol>
        <li>Vérifiez que l'appareil est connecté avec l'identifiant Apple ou le compte Google qui a effectué l'achat, et qu'il est en ligne.</li>
        <li>Ouvrez le jeu, touchez la roue dentée dans le menu principal (Réglages), puis la flèche circulaire (Restaurer l'achat).</li>
        <li>Répondez à la question pour les grands.</li>
      </ol>
      <p>Toujours verrouillée ? Écrivez-nous en indiquant la date du reçu de la boutique (sans données de carte, s'il vous plaît).</p>
    </div>
  </details>

  <details>
    <summary>Toute la famille peut-elle profiter d'un seul achat ?</summary>
    <div>
      <p><strong>iPhone et iPad :</strong> oui. L'Aventure complète est compatible avec le Partage familial d'Apple : les membres de votre groupe Partage familial peuvent la restaurer sur leurs propres appareils avec leur propre identifiant Apple, à condition que le partage des achats soit activé.</p>
      <p><strong>Android :</strong> Google Play ne partage pas les achats intégrés via la Bibliothèque familiale. L'achat fonctionne sur tous les appareils Android connectés au compte Google qui l'a effectué.</p>
    </div>
  </details>

  <details>
    <summary>Que comprend l'Aventure complète ? Y a-t-il un abonnement ?</summary>
    <div>
      <p>Les deux premiers chapitres se jouent sans achat. Un seul achat, à payer une fois, débloque l'Aventure complète : les chapitres 3 à 16, avec le Pays de l'Hiver, l'île, la ville et la Lune. Il n'y a pas d'abonnement et rien d'autre à acheter. Le prix est affiché dans la boutique dans votre devise, et le paiement est débité de votre compte Apple ou Google.</p>
    </div>
  </details>

  <details>
    <summary>Comment éviter que mon enfant achète quelque chose par erreur ?</summary>
    <div>
      <p>Chaque achat et chaque restauration passent d'abord par une question pour les grands (une multiplication). Vous pouvez aussi activer l'Autorisation d'achat (Partage familial d'Apple) ou les approbations d'achat dans Google Family Link, ou exiger un mot de passe pour les achats dans les réglages de l'App Store ou de Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Comment obtenir un remboursement ?</summary>
    <div>
      <p>Les paiements sont effectués auprès d'Apple ou de Google, ce sont donc eux qui gèrent les remboursements : sur iPhone et iPad sur <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>, sur Android depuis votre historique des commandes dans Google Play (<a href="https://support.google.com/googleplay/answer/2479637?hl=fr">aide de Google sur les remboursements</a>). Nous ne pouvons pas rembourser les achats nous-mêmes, mais nous vous aiderons volontiers en cas de problème.</p>
    </div>
  </details>

  <details>
    <summary>Comment effacer la partie et recommencer ?</summary>
    <div>
      <p>Dans le menu principal, touchez la roue dentée (Réglages), puis la corbeille (Effacer la partie), et répondez à la question pour les grands. Seule la partie de l'enfant qui joue en ce moment est effacée, et son jeu repart du début. Les autres parties et l'Aventure complète restent. Supprimer le jeu de l'appareil efface tout ce qu'il a enregistré.</p>
    </div>
  </details>

  <details>
    <summary>Frères et sœurs peuvent-ils avoir chacun leur partie ?</summary>
    <div>
      <p>Oui. Il y a trois sauvegardes, une par enfant, représentées par trois visages. Touchez le visage en haut à gauche du menu principal, puis choisissez qui joue. Chaque enfant garde sa propre progression et ses étoiles ; l'Aventure complète, les réglages et les photos sont partagés par toute la famille.</p>
    </div>
  </details>

  <details>
    <summary>Peut-on jouer avec une manette ?</summary>
    <div>
      <p>Oui. Connectez une manette et jouez : le joystick gauche fait courir, A fait sauter, X fait tourner la queue, le joystick droit oriente la caméra et Start met en pause. Les boutons à l'écran disparaissent pendant l'utilisation de la manette et reviennent dès que vous touchez l'écran. Certains écrans, comme la question pour les grands, nécessitent quand même de toucher l'écran.</p>
    </div>
  </details>

  <details>
    <summary>Faut-il Internet ?</summary>
    <div>
      <p>Non. Le jeu fonctionne entièrement hors ligne, en avion ou en voiture. Seuls l'achat ou la restauration de l'Aventure complète demandent une connexion à l'App Store ou à Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Quelles langues le jeu parle-t-il ?</summary>
    <div>
      <p>39 langues. Le jeu démarre dans la langue de votre appareil ; pour la changer, touchez la roue dentée (Réglages), puis le globe.</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>Sur quels appareils fonctionne-t-il ?</summary>
    <div>
      <ul>
        <li><strong>iPhone et iPad</strong> avec iOS ou iPadOS 17 ou plus récent.</li>
        <li>Téléphones et tablettes <strong>Android</strong> avec Android 10 ou plus récent et un processeur 64 bits.</li>
      </ul>
      <p>C'est un jeu en 3D : il tourne de façon plus fluide sur les appareils récents. Il se joue en mode paysage.</p>
    </div>
  </details>

  <details>
    <summary>Y a-t-il de la pub ? Le jeu collecte-t-il des données ?</summary>
    <div>
      <p>Pas de pub, pas de pistage, pas de compte et pas de chat, et le jeu ne collecte aucune donnée personnelle. Les parties enregistrées restent sur l'appareil. Lisez la <a href="${p.privacy}">politique de confidentialité</a> complète.</p>
    </div>
  </details>

  <details>
    <summary>Mon enfant est bloqué. Que faire ?</summary>
    <div>
      <p>Si une énigme prend trop de temps, un petit oiseau bleu vient montrer le chemin, et une flèche à l'écran indique toujours le prochain objectif. Plus de cœurs ? Ce n'est pas grave non plus : le jeu reprend au dernier point de contrôle.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">À propos du jeu</a>
    <a class="btn btn-ghost" href="${p.privacy}">Confidentialité</a>
  </div>`,
};
