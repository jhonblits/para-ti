/* ============================================================
   AQUÍ PUEDES CAMBIAR TODO LO QUE DICE LA PÁGINA
   Cambia solo lo que está entre comillas y guarda el archivo.
   ============================================================ */
const TEXTOS = {
  ella: "Yismeth",
  yo: "Jhon",

  // Tu número con código de país y sin espacios, por ejemplo "51987654321".
  // Si lo dejas vacío, WhatsApp le deja elegir a quién mandar el mensaje.
  whatsapp: "",

  // Canción: "video" es el código que va después de "v=" en el link de YouTube
  cancion: {
    titulo: "Nunca lo olvides",
    artista: "Airbag",
    frase: "Esta te la dedico a ti. Ponle play y sigue mirando.",
    video: "ue0RP3C1Brg"
  },

  // Flor: cada pétalo es [foto, frase, posición de la foto, zoom]
  petalos: [
    ["23", "Con algo rico al centro de la mesa y dos cucharas.", "62% 60%", 1.25],
    ["4",  "Con paseos sin mapa, solo para caminar a tu lado.", "50% 45%", 1.5],
    ["18", "Con flores un día cualquiera, sin esperar una fecha especial.", "50% 75%", 1],
    ["26", "Con un chiste malo, hasta que te salga esa risa.", "50% 5%", 1.1],
    ["55", "Con un peluche que te cuide cuando yo no esté cerca.", "52% 50%", 1],
    ["49", "Con paciencia, sobre todo en tus días difíciles.", "38% 40%", 1],
    ["73", "Dándote la mano cada vez que me la pidas, y cuando no, también.", "35% 40%", 1],
    ["45", "Con miradas que digan lo que a mí no me sale decir.", "50% 18%", 1.1]
  ],
  petalosFin: "Se acabaron los pétalos, pero no las ganas. Mañana planto otra flor y empiezo de nuevo.",

  pulpito: {
    triste: ["Si hoy es un día difícil", "Ven, te abrazo. No tienes que explicarme nada."],
    feliz:  ["Si hoy es un día lindo", "Cuéntamelo todo, con detalles. Tu alegría también es mía."]
  },

  pinturaFin: "Así llegaste tú: con un lápiz en la mano, a ponerle color a mis días.",

  // Luces de la plaza: [foto, frase]
  plaza: [
    ["7",  "Feliz Navidad. Mi regalo viene caminando hacia mí."],
    ["88", "Todo un arco azul, y yo mirándote a ti."],
    ["80", "Ni el farol se atrevió a brillar más que tú."],
    ["86", "Con esta noche me quedo."],
    ["85", "El ángel toca la trompeta. Yo te canto bajito."],
    ["10", "Te apoyas en la reja y se detiene la plaza."],
    ["59", "De noche también te queda bonito el mundo."]
  ],
  plazaFin: "Toda la plaza encendida, y yo sigo mirándote a ti.",

  videos: {
    "8":  "Una tarde echados en el pasto, sin apuro.",
    "9":  "Tú grabas, yo pongo caras.",
    "94": "La música a todo volumen y tú a mi lado.",
    "97": "Tú leías la carta. Yo te leía a ti."
  },

  // Álbum: [foto, frase]
  album: [
    ["31", "La buganvilia floreció, pero no te gana."],
    ["17", "El sol se acomodó detrás de ti."],
    ["54", "Ya sospechaba que tenías alas."],
    ["36", "Cancún puede esperar. El paraíso es donde estés tú."],
    ["60", "De azul noche. Se me olvidó lo que iba a decir."],
    ["40", "El río pasa. Lo que siento por ti se queda."],
    ["16", "Los picaflores saben bien a qué flor acercarse."],
    ["51", "Sin apuro, como la tortuga. Contigo el tiempo rinde."],
    ["21", "Mil colores atrás, y yo mirando tus ojos."],
    ["63", "Los tulipanes te miran de reojo, un poco celosos."],
    ["2",  "El arco está pintado de flores. Faltaba la principal."],
    ["29", "Si la pileta concede deseos, ya gasté el mío en ti."],
    ["20", "Esa sonrisa alumbra más que todas las luces del lugar."],
    ["35", "Abre los brazos, que ahí voy."],
    ["28", "Sentada así, pareces sacada de un cuento."],
    ["65", "En el estadio y en la vida, soy tu hincha."],
    ["6",  "Una casita, unas luces y tú. No pido más."],
    ["27", "Qué vista más linda. Y el patio también es bonito."],
    ["92", "Vienes hacia mí y se me arregla el día."],
    ["77", "París de fondo, café al frente y tú en el medio. Listo, viajamos."],
    ["25", "No sé qué mirabas. Yo te miraba a ti."],
    ["34", "Guárdame un sitio en esa banca."],
    ["62", "Elegancia es esto. Fin de la explicación."],
    ["42", "Cielo azul, sol de plaza y tú al centro de todo."],
    ["1",  "Hasta el espejo quiere que te quedes un rato más."],
    ["5",  "El cielo se puso celeste para salir en tu foto."],
    ["46", "Ese perfil merece su propio marco."],
    ["48", "Las nubes hicieron fila para verte."],
    ["12", "Verde por todos lados, y tú al centro."],
    ["79", "Conozco esa sonrisa mirando el menú: ya tienes hambre."],
    ["52", "Qué suerte la de esa tortuga, tenerte tan cerca."],
    ["32", "Donde tú te apoyas, ahí quiero estar yo."],
    ["3",  "Un parque entero, y yo solo te vi a ti."],
    ["93", "Entre todas las flores, me quedo contigo."]
  ],

  // Corazón de cerámica: una disculpa por cada pedacito (son 5)
  perdon: [
    "Perdón por las veces que no te entendí.",
    "Perdón si alguna vez respondí antes de escucharte bien.",
    "Estoy aprendiendo a preguntarte en lugar de suponer.",
    "Estoy mejorando de a pocos: por ti, por mí y por los dos.",
    "No te prometo ser perfecto. Te prometo no dejar de intentarlo."
  ],
  perdonFin: "Ya está entero otra vez. Le dejo las marcas a la vista, porque de ellas aprendí a quererte mejor.",

  // Respuestas de la carta sincera: [botón, lo que lee ella, mensaje que te llega]
  sinceridad: [
    ["Me siento bien contigo",
     "Gracias por decírmelo. Voy a cuidar eso todos los días, sin darlo por hecho.",
     "Leí tu carta. Me siento bien contigo."],
    ["Hay algo que quiero conversar",
     "Gracias por confiar en mí. Cuando quieras y donde quieras, yo escucho primero y hablo después.",
     "Leí tu carta. Hay algo que quiero conversar contigo."],
    ["Necesito un poco de espacio",
     "Está bien, tómate el tiempo que necesites. No voy a presionarte ni a reclamarte nada.",
     "Leí tu carta. Necesito un poco de espacio."]
  ],

  mensajeSi: "¡Sí quiero! Acabo de abrir tu retablo."
};
