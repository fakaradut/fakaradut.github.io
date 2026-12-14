// Fluffytail legal pages in Spanish: translated from the English in ../fluffytail.mjs.
export default {
  updated: '17 de diciembre de 2026',
  t: {
    locale: 'es_ES',
    language: 'Idioma',
    game: 'Fluffytail: Ardilla aventurera',
    skip: 'Saltar al contenido', home: 'Inicio de Moon Arc Works',
    nav: { game: 'Juego', privacy: 'Privacidad', terms: 'Condiciones', support: 'Soporte' },
    foot: { studio: 'Moon Arc Works', contact: 'Contacto', label: 'Pie de página' },
    pages: {
      privacy: {
        title: 'Política de privacidad – Fluffytail: Ardilla aventurera | Moon Arc Works',
        desc: 'Fluffytail: Ardilla aventurera no recoge datos personales: sin anuncios, sin análisis, sin rastreo, sin cuentas. Las partidas guardadas se quedan en el dispositivo.',
      },
      terms: {
        title: 'Condiciones de uso – Fluffytail: Ardilla aventurera | Moon Arc Works',
        desc: 'Condiciones de uso para padres: la licencia, la compra única de la Aventura completa, En familia, los reembolsos a través de Apple o Google y tus derechos como consumidor.',
      },
      support: {
        title: 'Soporte – Fluffytail: Ardilla aventurera | Moon Arc Works',
        desc: 'Ayuda para padres: restaurar la Aventura completa, En familia, borrar la partida, idiomas y dispositivos compatibles de Fluffytail: Ardilla aventurera.',
      },
    },
  },
  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Ardilla aventurera</p>
  <h1>Política de privacidad</h1>
  <p class="updated">Última actualización: <time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>En resumen</h2>
    <ul>
      <li>El juego <strong>no recoge ningún dato personal</strong> de nadie, tampoco de los niños.</li>
      <li>Sin anuncios, sin análisis, sin rastreo, sin cuentas y sin chat. El juego funciona sin conexión y no envía nada ni a nosotros ni a nadie.</li>
      <li>El progreso y los ajustes se guardan solo en tu dispositivo (y en tu propia copia de seguridad de iCloud o Google, si la usas), y puedes borrarlos cuando quieras.</li>
      <li>La única compra opcional la gestionan Apple o Google. Solo para eso el juego se comunica con el App Store o Google Play en el dispositivo. Nunca vemos ningún dato de pago.</li>
    </ul>
  </div>

  <h2>Quiénes somos y cómo contactarnos</h2>
  <p><strong>Fluffytail: Ardilla aventurera</strong> (en inglés <span lang="en">Fluffytail: Squirrel Adventure</span>; «el juego») lo desarrolla y publica <strong>Moon Arc Works</strong> («nosotros»). Los únicos datos personales que nos llegan son los correos que nos envías, y Moon Arc Works es responsable de ellos (el «responsable del tratamiento» según el RGPD, el «<span lang="tr">veri sorumlusu</span>» según la KVKK de Turquía). Para cualquier cuestión de privacidad, escríbenos a ${h.mail}.</p>
  <p>Esta política cubre el juego en iPhone, iPad y Android, y estas páginas web.</p>

  <h2>Qué recoge el juego</h2>
  <p><strong>Nada.</strong> El juego no recoge, no guarda en nuestros sistemas, no usa, no comparte ni vende ningún dato personal. En concreto:</p>
  <ul>
    <li>nunca pide un nombre, edad, fecha de nacimiento, dirección de correo, número de teléfono, foto, voz ni ubicación, y no tiene ningún sitio donde escribirlos;</li>
    <li>no tiene cuentas, inicio de sesión, chat, lista de amigos ni clasificaciones, ni ninguna forma de compartir nada con otros jugadores;</li>
    <li>no muestra anuncios y no contiene software (SDK) de publicidad, análisis, informes de fallos, redes sociales ni rastreo, sea de quien sea;</li>
    <li>no lee el identificador de publicidad (IDFA o ID de publicidad de Android) ni ningún otro identificador del dispositivo;</li>
    <li>no envía nada ni a nosotros ni a nadie, y no hay ningún servidor nuestro con el que comunicarse. Su única conexión es con el App Store o Google Play en el dispositivo, para la compra que se describe más abajo: al iniciarse el juego, para comprobar si se ha comprado la Aventura completa y mostrar su precio en tu moneda, y cuando un adulto la compra o la restaura. Sin conexión, el juego funciona exactamente igual.</li>
  </ul>

  <h2>Qué se queda en tu dispositivo</h2>
  <p>Para que tu hijo o hija pueda seguir donde lo dejó, el juego guarda algunas cosas en su propio almacenamiento privado del dispositivo:</p>
  <ul>
    <li>el progreso de hasta tres niños (una partida guardada para cada uno): capítulos alcanzados, bellotas doradas, estrellas, disfraces y pegatinas;</li>
    <li>los ajustes: volumen de la música y del sonido, vibración, controles e idioma;</li>
    <li>si la Aventura completa está desbloqueada;</li>
    <li>las imágenes tomadas con el modo foto del juego. Se quedan dentro del juego; no se añaden a tu fototeca.</li>
  </ul>
  <p>Nada de esto se envía ni a nosotros ni a nadie, y nada de esto identifica a tu hijo o hija.</p>
  <ul>
    <li><strong>iPhone y iPad:</strong> si usas la copia de seguridad de iCloud o haces copias en un ordenador, la copia de Apple puede incluir las partidas guardadas del juego <strong>y las imágenes del modo foto</strong>, dentro de tu propia cuenta. Nosotros no tenemos acceso a ella.</li>
    <li><strong>Android:</strong> si la copia de seguridad está activada, la copia de Google puede incluir las partidas guardadas, los ajustes y si la Aventura completa está desbloqueada (nunca las fotos), dentro de tu propia cuenta de Google. Tampoco tenemos acceso a ella.</li>
  </ul>

  <h2>Cuánto tiempo se conservan los datos y cómo borrarlos</h2>
  <p>Las partidas guardadas permanecen en el dispositivo hasta que las borres. No conservamos nada sobre ti ni sobre tu hijo o hija, porque desde el juego no nos llega nada.</p>
  <ul>
    <li><strong>Empezar de nuevo:</strong> en el menú principal, toca el engranaje (Ajustes), luego la papelera (Borrar partida) y responde a la pregunta para adultos. Así se borra el progreso del niño que está jugando en ese momento; las demás partidas se mantienen y la Aventura completa sigue desbloqueada.</li>
    <li><strong>Borrarlo todo:</strong> elimina el juego del dispositivo. Así se eliminan las partidas guardadas, los ajustes y las imágenes del modo foto. Una compra nunca se pierde: queda asociada a tu ID de Apple o a tu cuenta de Google y se puede restaurar (consulta <a href="${p.support}">Soporte</a>).</li>
  </ul>
  <p>Como el juego no recoge datos personales, no hay ningún consentimiento que dar ni que retirar. Si alguna vez nos has escrito un correo, puedes pedirnos en cualquier momento que borremos esos mensajes (ver más abajo).</p>

  <h2>Compras</h2>
  <p>Los dos primeros capítulos se juegan sin comprar. Una compra opcional y única, la Aventura completa, desbloquea el resto. Antes de comprarla o restaurarla aparece una pregunta para adultos.</p>
  <ul>
    <li>La compra se hace a través del App Store de Apple o de Google Play. Apple o Google gestionan el pago según sus propias políticas de privacidad (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=es">Google</a>).</li>
    <li>Para ello, el juego incluye los componentes de compra de Apple y de Google, mediante un complemento de código abierto. Solo se comunican con la tienda: al iniciarse el juego (para comprobar la compra y obtener su precio) y al comprar o restaurar.</li>
    <li><strong>Android:</strong> la biblioteca de compras de Google (Google Play Billing) solicita por sí misma el permiso de acceso a internet. Google puede recibir diagnósticos técnicos sobre el funcionamiento de esa biblioteca, según su propia política de privacidad. Esa información va a Google, nunca a nosotros.</li>
    <li>Nunca vemos tu nombre, tu cuenta, tu tarjeta ni ningún otro dato de pago. Lo único que el juego sabe por la tienda del dispositivo es si se ha comprado la Aventura completa y su precio. Apple y Google nos envían informes de ventas que no te identifican.</li>
  </ul>

  <h2>Terceros</h2>
  <p>No compartimos, vendemos ni alquilamos ningún dato, y ningún dato sobre ti o tu hijo o hija sale del juego hacia nosotros ni hacia ningún otro tercero. El juego está hecho con el motor de código abierto Godot, que no envía nada. Si esto cambiara algún día, cualquier socio tendría que proteger los datos al menos tan bien como exigen esta política y las normas de Apple y Google para apps infantiles, y antes actualizaríamos esta política y las etiquetas de privacidad de las tiendas.</p>
  <p>Si has activado en los ajustes de tu dispositivo la opción de compartir datos con los desarrolladores de apps, Apple o Google pueden mostrarnos informes anónimos de fallos y de rendimiento (por ejemplo, el modelo del dispositivo, la versión del sistema y el punto en que se detuvo el juego). Apple y Google los recogen según sus propias políticas; no te identifican ni a ti ni a tu hijo o hija, y solo los usamos para corregir errores. Puedes desactivarlo cuando quieras: en iPhone y iPad en Ajustes › Privacidad y seguridad › Análisis y mejoras, y en Android en los ajustes de uso y diagnóstico de tu dispositivo.</p>

  <h2>Privacidad de los niños</h2>
  <p>Fluffytail está hecho para niños de 6 a 8 años y pensado para la categoría Niños del App Store y el programa Familias de Google Play. Cumplimos la Ley de Protección de la Privacidad Infantil en Internet de EE. UU. (COPPA), las normas del RGPD de la UE y del Reino Unido sobre los datos de menores y leyes similares, como la KVKK de Turquía. Como el juego no recoge información personal, nunca necesita pedir datos personales ni consentimiento a un niño ni a sus padres.</p>
  <p>Un niño no puede escribir datos personales, compartir imágenes, hablar con otros jugadores ni salir del juego tocando un enlace. Comprar, restaurar una compra, borrar la partida y todo lo que lleva fuera del juego (incluida esta política y la página de valoración de la tienda) están protegidos por una pregunta pensada para adultos.</p>

  <h2>Si nos escribes</h2>
  <p><strong>Qué:</strong> tu dirección de correo y lo que escribas.<br><strong>Para qué y con qué base jurídica:</strong> para responderte (art. 6.1.b) y f) del RGPD; art. 5(2)(c) y (f) de la KVKK).</p>
  <p>Solo los usamos para responderte; nunca te añadimos a una lista de correo ni compartimos tu mensaje. Nuestro correo nos llega a través de nuestros proveedores: Cloudflare, Inc. (EE. UU.), que reenvía el correo enviado a nuestra dirección, y Google (EE. UU., Irlanda), que aloja el buzón, cada uno según su propia política de privacidad. Esto significa que tu correo se transfiere fuera de Turquía y del EEE, a EE. UU. Desde Turquía, la transferencia es necesaria para responder a tu solicitud (art. 9(6)(b) de la KVKK). Desde el EEE y el Reino Unido, se basa en la decisión de adecuación del Marco de Privacidad de Datos UE-EE. UU. o en las cláusulas contractuales tipo de la UE.</p>
  <p>Borramos las conversaciones de soporte cuando ya no son necesarias, como máximo 12 meses después del último mensaje, y antes si nos lo pides. <strong>Si eres un niño o una niña, pide por favor a un adulto que nos escriba por ti.</strong></p>

  <h2>Tus derechos</h2>
  <p>Según dónde vivas (por ejemplo, en virtud del RGPD, el RGPD del Reino Unido, la KVKK, la COPPA o las leyes de los estados de EE. UU.), tú (o, en nombre de tu hijo o hija, su padre, su madre o su tutor legal) puedes preguntarnos si tratamos datos personales sobre ti, para qué y quién los recibe; pedir que se corrijan o se borren, o que se limite su tratamiento; oponerte a su uso; pedir una copia; y reclamar una indemnización si un tratamiento ilícito te ha causado daños.</p>
  <p>Para el juego, la respuesta es sencilla: no tenemos ninguno. Para los correos que nos hayas enviado, escríbenos a ${h.mail} y te responderemos <strong>en un plazo de 30 días</strong>, de forma gratuita.</p>
  <p><strong>Reclamaciones:</strong></p>
  <ul>
    <li>En el EEE: ante la autoridad de protección de datos del país donde vivas o trabajes (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">lista</a>).</li>
    <li>En el Reino Unido: ante la <a href="https://ico.org.uk">ICO</a>.</li>
    <li>En EE. UU.: ante la Comisión Federal de Comercio (FTC) o el fiscal general de tu estado.</li>
    <li>En Turquía: primero debes dirigirte a nosotros (art. 13 de la KVKK). Si rechazamos tu solicitud, si nuestra respuesta te parece insuficiente o si no respondemos en 30 días, puedes presentar una reclamación ante la <a href="https://www.kvkk.gov.tr">Junta de Protección de Datos Personales</a> en los 30 días siguientes a conocer nuestra respuesta y, en todo caso, en los 60 días siguientes a tu solicitud (art. 14 de la KVKK).</li>
  </ul>

  <h2>Seguridad</h2>
  <p>Las partidas guardadas se conservan en el almacenamiento privado del juego, que el sistema operativo protege de otras apps. Los pagos pasan por los sistemas seguros de Apple y de Google, y nuestro correo viaja por conexiones cifradas.</p>

  <h2>Estas páginas web</h2>
  <p>moonarcworks.com no usa cookies, ni herramientas de análisis, ni rastreadores. Está alojada en GitHub Pages (GitHub, Inc., EE. UU.) y se sirve a través de Cloudflare; como cualquier servidor web, pueden guardar registros técnicos de corta duración, como direcciones IP, para mantener el sitio seguro y en funcionamiento. Nuestras páginas recuerdan algunas preferencias, como el idioma que hayas elegido, en tu propio navegador; esa información nunca sale de tu dispositivo.</p>

  <h2>Cambios en esta política</h2>
  <p>Si cambiamos esta política, actualizaremos esta página y la fecha de arriba. Si algún día quisiéramos que el juego recogiera algún dato, cambiaríamos esta política y las etiquetas de privacidad de las tiendas antes de que esa actualización te llegara, y pediríamos el consentimiento verificable de los padres allí donde la ley lo exija.</p>

  <h2>Contacto</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,
  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Ardilla aventurera</p>
  <h1>Condiciones de uso</h1>
  <p class="updated">Última actualización: <time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">Estas condiciones son para padres, madres y tutores.</p>

  <h2>Quién ofrece el juego</h2>
  <p><strong>Fluffytail: Ardilla aventurera</strong> («el juego») lo desarrolla y publica <strong>Moon Arc Works</strong> («nosotros»). Para cualquier pregunta: ${h.mail}.</p>
  <p>Al descargar el juego o dejar que tu hijo o hija juegue, aceptas estas condiciones. Si has descargado el juego del App Store, también se aplica el <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Contrato de licencia estándar para el usuario final</a> de Apple, y estas condiciones lo complementan. La <a href="${p.privacy}">Política de privacidad</a> explica que el juego no recoge datos personales.</p>

  <h2>Licencia de uso</h2>
  <p>Te concedemos una licencia personal, intransferible y no exclusiva para que tu familia juegue al juego en tus dispositivos con fines personales y no comerciales. El código, los personajes, las ilustraciones, la música y los textos del juego nos pertenecen. No lo copies, modifiques, sometas a ingeniería inversa ni revendas, salvo cuando la ley lo permita expresamente. Los componentes de código abierto y las fuentes del juego tienen sus propias licencias, que figuran en la página Ajustes › Licencias del juego.</p>

  <h2>Los primeros capítulos y la Aventura completa</h2>
  <ul>
    <li>Los dos primeros capítulos se juegan sin comprar. No hay anuncios ni suscripción.</li>
    <li>La <strong>Aventura completa</strong> es una compra opcional y única que desbloquea los capítulos restantes. Su precio se muestra en la tienda, en tu moneda, antes de comprar. El pago se carga en tu cuenta de Apple o de Google cuando confirmas la compra.</li>
    <li>Comprar y restaurar están protegidos por una pregunta pensada para adultos. También puedes activar Solicitar la compra de Apple o las aprobaciones de Google Family Link.</li>
    <li>La compra queda asociada a tu ID de Apple o a tu cuenta de Google y se puede restaurar en un dispositivo nuevo. En iPhone y iPad se puede compartir con tu familia mediante En familia de Apple.</li>
    <li>Las compras se hacen con Apple o con Google. Las <strong>solicitudes de reembolso y de desistimiento</strong> se tramitan a través de ellos, según sus normas y la ley: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=es">Google Play</a>. Si algo va mal, escríbenos y te ayudaremos.</li>
  </ul>

  <h2>Actualizaciones y disponibilidad</h2>
  <p>Trabajamos para que el juego funcione bien, pero no podemos prometer que no tenga errores. Las actualizaciones pueden añadir o cambiar contenido. No retiraremos contenido de una Aventura completa que hayas comprado. El juego funciona sin conexión; solo comprar y restaurar requieren conexión con la tienda.</p>

  <h2>Responsabilidad</h2>
  <p>En la medida en que la ley lo permita, el juego se ofrece «tal cual». En la medida en que la ley lo permita, no somos responsables de las pérdidas indirectas derivadas del uso del juego. Este límite no se aplica a los daños que causemos de forma intencionada o por negligencia grave, a los daños a la vida o la salud ni a ninguna otra responsabilidad que la ley no nos permita limitar. Vigila el tiempo de pantalla y el entorno de tu hijo o hija mientras juega.</p>

  <h2>Tus derechos como consumidor</h2>
  <p><strong>Nada de lo dispuesto en estas condiciones elimina ni limita los derechos que la ley te reconoce como consumidor.</strong></p>

  <h2>Legislación aplicable</h2>
  <p>Estas condiciones se rigen por las leyes de la República de Turquía. Si eres consumidor, se siguen aplicando las normas imperativas de protección de los consumidores del país donde vives, y puedes acudir a los tribunales de tu propio país. En Turquía también puedes acudir a las juntas arbitrales de consumo y a los tribunales de consumo. Si algo va mal, escríbenos primero; la mayoría de los problemas se resuelven rápido así.</p>

  <h2>Cambios en estas condiciones</h2>
  <p>Podemos actualizar estas condiciones. La fecha de arriba indica la última versión. Si sigues usando el juego después de un cambio, aceptas la nueva versión.</p>

  <h2>Contacto</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,
  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Ardilla aventurera</p>
  <h1>Soporte</h1>
  <p class="lead">¿Necesitas ayuda? Escríbenos; leemos todos los mensajes y solemos responder en pocos días.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">Nos ayuda que nos digas tu dispositivo (por ejemplo, iPhone 13 o Galaxy Tab A8), la versión del sistema y qué ha pasado. Por favor, no nos envíes datos personales que no necesitemos. Si eres un niño o una niña, pide a un adulto que nos escriba por ti.</p>

  <h2>Preguntas de los padres</h2>

  <details>
    <summary>¿Cómo restauro la Aventura completa?</summary>
    <div>
      <p>El juego consulta la tienda al iniciarse, así que en un dispositivo nuevo o después de reinstalarlo, la Aventura completa suele volver sola. Si no vuelve:</p>
      <ol>
        <li>Comprueba que el dispositivo tiene la sesión iniciada con el mismo ID de Apple o la misma cuenta de Google con que se hizo la compra, y que está conectado a internet.</li>
        <li>Abre el juego, toca el engranaje del menú principal (Ajustes) y luego la flecha circular (Restaurar compra).</li>
        <li>Responde a la pregunta para adultos.</li>
      </ol>
      <p>¿Sigue bloqueada? Escríbenos con la fecha del recibo de la tienda (sin datos de la tarjeta, por favor).</p>
    </div>
  </details>

  <details>
    <summary>¿Puede usar toda la familia una sola compra?</summary>
    <div>
      <p><strong>iPhone y iPad:</strong> sí. La Aventura completa es compatible con En familia de Apple, así que los miembros de tu grupo En familia pueden restaurarla en sus propios dispositivos con su propio ID de Apple, siempre que la opción de compartir compras esté activada.</p>
      <p><strong>Android:</strong> Google Play no comparte las compras dentro de apps a través de la Biblioteca familiar. La compra funciona en todos los dispositivos Android con la sesión iniciada en la cuenta de Google con que se hizo.</p>
    </div>
  </details>

  <details>
    <summary>¿Qué incluye la Aventura completa? ¿Hay suscripción?</summary>
    <div>
      <p>Los dos primeros capítulos se juegan sin comprar. Una sola compra, de pago único, desbloquea la Aventura completa: los capítulos 3 a 16, con la Tierra del Invierno, la isla, la ciudad y la Luna. No hay suscripción ni nada más que comprar. El precio se muestra en la tienda en tu moneda, y el pago se carga en tu cuenta de Apple o de Google.</p>
    </div>
  </details>

  <details>
    <summary>¿Cómo evito que mi hijo o hija compre algo sin querer?</summary>
    <div>
      <p>Antes de cada compra y de cada restauración aparece una pregunta para adultos (una multiplicación). También puedes activar Solicitar la compra (En familia de Apple) o las aprobaciones de compras en Google Family Link, o exigir una contraseña para las compras en los ajustes del App Store o de Google Play.</p>
    </div>
  </details>

  <details>
    <summary>¿Cómo consigo un reembolso?</summary>
    <div>
      <p>Los pagos se hacen a Apple o a Google, así que son ellos quienes gestionan los reembolsos: en iPhone y iPad en <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>, y en Android desde tu historial de pedidos de Google Play (<a href="https://support.google.com/googleplay/answer/2479637?hl=es">ayuda de Google sobre reembolsos</a>). Nosotros no podemos reembolsar compras, pero te ayudaremos con gusto si algo ha ido mal.</p>
    </div>
  </details>

  <details>
    <summary>¿Cómo borro la partida y empiezo de nuevo?</summary>
    <div>
      <p>En el menú principal, toca el engranaje (Ajustes), luego la papelera (Borrar partida) y responde a la pregunta para adultos. Solo se borra la partida del niño que está jugando en ese momento, y su juego vuelve a empezar desde el principio. Las demás partidas y la Aventura completa se mantienen. Si eliminas el juego del dispositivo, se borra todo lo que había guardado.</p>
    </div>
  </details>

  <details>
    <summary>¿Puede cada hermano tener su propia partida?</summary>
    <div>
      <p>Sí. Hay tres partidas guardadas, una para cada niño, que aparecen como tres caras. Toca la cara de arriba a la izquierda del menú principal y elige quién juega. Cada niño conserva su propio progreso y sus estrellas; la Aventura completa, los ajustes y las fotos los comparte toda la familia.</p>
    </div>
  </details>

  <details>
    <summary>¿Se puede jugar con mando?</summary>
    <div>
      <p>Sí. Conecta un mando y a jugar: el joystick izquierdo sirve para correr, A para saltar, X para girar la cola, el joystick derecho mueve la cámara y Start pone el juego en pausa. Los botones de la pantalla se ocultan mientras se usa el mando y vuelven a aparecer al tocar la pantalla. Algunas pantallas, como la pregunta para adultos, siguen necesitando un toque.</p>
    </div>
  </details>

  <details>
    <summary>¿Necesita internet?</summary>
    <div>
      <p>No. El juego funciona totalmente sin conexión, en el avión o en el coche. Solo para comprar o restaurar la Aventura completa hace falta conectarse al App Store o a Google Play.</p>
    </div>
  </details>

  <details>
    <summary>¿En qué idiomas está?</summary>
    <div>
      <p>En 39 idiomas. El juego se inicia en el idioma de tu dispositivo; para cambiarlo, toca el engranaje (Ajustes) y luego el globo terráqueo.</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>¿En qué dispositivos funciona?</summary>
    <div>
      <ul>
        <li><strong>iPhone y iPad</strong> con iOS o iPadOS 17 o posterior.</li>
        <li>Móviles y tabletas <strong>Android</strong> con Android 10 o posterior y procesador de 64 bits.</li>
      </ul>
      <p>Es un juego en 3D, así que en los dispositivos más nuevos va más fluido. Se juega en horizontal.</p>
    </div>
  </details>

  <details>
    <summary>¿Tiene anuncios? ¿Recoge datos?</summary>
    <div>
      <p>Sin anuncios, sin rastreo, sin cuentas y sin chat, y el juego no recoge datos personales. Las partidas guardadas se quedan en el dispositivo. Lee la <a href="${p.privacy}">política de privacidad</a> completa.</p>
    </div>
  </details>

  <details>
    <summary>Mi hijo o hija se ha atascado. ¿Qué hago?</summary>
    <div>
      <p>Si un rompecabezas se alarga demasiado, un pajarito azul llega volando para enseñar el camino, y una flecha en la pantalla siempre señala el siguiente objetivo. Quedarse sin corazones tampoco es un problema: el juego continúa desde el último punto de control.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">Sobre el juego</a>
    <a class="btn btn-ghost" href="${p.privacy}">Privacidad</a>
  </div>`,
};
