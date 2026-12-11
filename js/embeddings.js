import { BUSINESS_RULES } from "./config.js";
import { fetchEmbedding } from "./geminiClient.js";

const knowledgeBase = [];

const NEVADA_SEED_DOCS = [
  "Saludos, atención inicial y resumen general de Heladería Nevada: Hola, buenos días, buenas tardes, qué tal, ayuda, qué puedes hacer, quién eres, información general sobre Heladería Nevada en Girón, qué venden, menú, carta 2026, precios y recomendaciones. Heladería Nevada tiene tradición desde 1990 acompañando generaciones con sabor y cariño. Ofrecemos cholados, especiales con helado, ensalada de frutas, conos, vasos, canastas, copas infantiles, helados suaves, crocantes, sundae, frappes, malteadas, nevados, jugos naturales, raspados y helado casero. Nota importante: todo artículo para llevar tiene un costo adicional.",
  "Ubicación, dirección, contacto, WhatsApp, Instagram y características del local: Heladería Nevada está ubicada en Calle 19 #25-127, Barrio Portal Campestre, Girón, Santander, Colombia. Nuestro WhatsApp y línea de pedidos es +57 314 218 1192. Nuestro Instagram es @nevada.giron y nuestro enlace oficial es linktr.ee/heladerianevada. Somos un establecimiento Pet Friends (aceptamos mascotas). Todo artículo para llevar tiene un costo adicional.",
  "Sabores de helado disponibles en Heladería Nevada (21 sabores): Café, Vainilla Suave, Crema de whisky, Pie de limón, Arequipe, Chocolatina, Banana cream, Queso con bocadillo, Ron con pasas, Crema maní, Galleta óreo, Brownie, Frutos rojos, Galleta sultana, Maracuyá, Brevas con arequipe, Cheesecake de mora, Macadamia, Vainilla chips, Chicle masmelos y Chocolate.",
  "Cholados de Heladería Nevada: Cholado Nevada ($16.000: dos porciones de helado de vainilla, salsa de mora, leche condensada, chocolatina y frutas como piña en almíbar, papaya, mango, pulpa de maracuyá y banano); Cholado Ice ($15.500: hielo triturado con esencia de kola, helado de vainilla, leche condensada, milo y frutas como piña en almíbar, guanábana, mango, banano y pulpa de maracuyá); Cholado Paradise ($15.500: hielo triturado, pulpa de lulo, pulpa de maracuyá, guanábana, leche condensada, helado de maracuyá y milo); Cholado Clásico ($17.000: dos porciones de helado a preferencia, manzana, mora, leche condensada, chocolatina y frutas); Cholado School ($17.500: dos porciones de helado, fresa, masmelos, frutas, mora, leche condensada y chocolatina); Cholado Weekend ($17.500: dos porciones de helado, fresa, durazno, frutas, mora, leche condensada y chocolatina).",
  "Especiales con helado y frutas: Ensalada de frutas ($18.500 o $19.900 con piña en almíbar, papaya, mango, fresa, manzana, banano, leche condensada, salsa de mora, crema de leche, queso doble crema, granola y una porción de helado); Banana Split ($17.500: banano, tres porciones de helado, chantilly, mora, leche condensada, salsa de chocolate, maní, chips de chocolate y barquillo); Peach Melba ($15.300: durazno en almíbar, tres porciones de helado, chantilly, salsas, maní, chips y barquillo); Brownie + Helado ($14.500: brownie caliente o frío, dos porciones de helado, crema de leche, chips de chocolate y galleta); Salpicón con lecherita ($9.000) y Salpicón con helado ($12.800).",
  "Postres, fresas, opciones fit/light y copas de maracuyá: Fresas con Crema ($15.500: fresas con crema chantilly y salsa de mora); Fresas con granola ($14.800: fresas, helado suave de vainilla, chantilly, mora, granola y crema de leche); Copa Fit ($15.500: yogur griego, helado suave de vainilla, kiwi, fresa, mango, granola y salsa de mora); Copa Light ($15.500: yogur griego, kiwi, fresa, mango y granola, sin helado); Merengón ($17.800: base de merengón, durazno, fresa, frutos rojos, helado y chantilly); Mix Maracuyá ($12.800: tres porciones de helado de maracuyá, pulpa de maracuyá, crema de leche, leche condensada y barquillo); Mix Mango Maracuyá ($13.000).",
  "Copas Infantiles y Canastas de galleta: Copas Infantiles ($9.000 cada una: Copa Payaso con cono galleta, pepitas de colores, chicles, masmelos y gomita; Copa Piñata con galleta waffer, pepitas y minichicles; Copa Abejita con galleta waffer, salsa de chocolate, pepitas y chicles; todas incluyen dos porciones de helado del sabor preferido). Canastas de galleta con dos porciones de helado: Mini Canasta ($9.000 con mora, chocolatina y galleta), Canasta Especial ($12.500 con mora, leche condensada, chocolate, maní, chips y barquillo) y ChocoCanasta ($13.000 con cobertura de chocolate).",
  "Conos, Vasos y Sundae clásico: Cono Sencillo ($6.500: una porción de helado y salsa); Cono Doble ($8.000: dos porciones y salsa); Cono Vaso Sencillo ($7.500); Cono Vaso Doble ($9.000); Cono Especial ($16.000: base de galleta, tres porciones de helado, chantilly, mora, leche condensada, chocolate, maní, chips y galleta); Vaso Sencillo ($6.500 con galleta y salsa); Vaso Doble ($8.000 con galleta y salsa); Sundae clásico ($13.500: tres porciones de helado, chips, maní, leche condensada, mora, chocolate y barquillo).",
  "Helados Suaves, Crocantes, Sundae suave e Instantáneos: Copas suaves de $9.900 (Copa M&Ms, Copa Oreo, Copa Brownie) y Copa Gomosa ($7.800). Crocantes: Crocante Vainilla ($7.000), Crocante Chocolate ($10.200), Crocante Uvas Pasas ($10.200), Crocante Chococrispy ($11.000), Crocante Chocomaní ($11.200). Copa Topping ($12.900 con topping de piña, frutos rojos, guanábana, brevas, maracuyá, lechera o durazno; cobertura de chocolate adicional por $1.500). Sundae de helado suave de vainilla con dos toppings: Pequeño ($7.500), Mediano ($14.000), Grande ($22.000). Instantáneos: Uvas Pasas ($8.500), Chocolate ($8.800), Chocomaní ($9.000), Chococrispy ($9.000).",
  "Frappes y Malteadas: Frappe Café ($14.500: frappe, chantilly, chips de chocolate, salsa de arequipe y barquillo); Frappe Milo ($14.800: frappe, chantilly, chips, salsa de chocolate y barquillo); Malteada Clásica ($18.500: batido de helado del sabor preferido, chantilly y topping); Malteada Gourmet Manjar de Chocolate ($19.800: batido de manjar de chocolate, cobertura, chocolatina, chantilly y galleta); Malteada Gourmet M&Ms ($19.800: batido de helado M&Ms, salsa de chocolate, M&Ms, chantilly y galleta).",
  "Bebidas Refrescantes, Nevados, Jugos Naturales, Raspados y Caseritos: Helado casero tradicional ($6.000, preguntar sabores disponibles); Nevado Tradicional ($14.000 en sabores mora, maracuyá, limón, fresa, mango o guanábana); Nevado Especial ($14.500 de mango biche o limonada de coco); Jugos Naturales ($9.000 en agua o leche de una o dos frutas: mora, maracuyá, limón, fresa, mango, guanábana, banano, papaya y lulo); Raspados ($7.500 de kola, limón, mandarina o maracuyá con leche condensada, miel y pulpa de maracuyá)."
];

function cosineSimilarity(vecA, vecB) {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

export async function initializeNevadaKnowledge(apiKey) {
  knowledgeBase.length = 0;
  for (const text of NEVADA_SEED_DOCS) {
    const vector = await fetchEmbedding(apiKey, text);
    knowledgeBase.push({ text, vector });
  }
  return knowledgeBase.length;
}

export async function evaluateTopicAndGetContext(apiKey, userMessage) {
  if (knowledgeBase.length === 0) {
    return { isAllowed: true, hasContext: false, context: "" };
  }

  const queryVector = await fetchEmbedding(apiKey, userMessage);

  const ranked = knowledgeBase
    .map((item) => ({
      text: item.text,
      score: cosineSimilarity(queryVector, item.vector)
    }))
    .sort((a, b) => b.score - a.score);

  console.log("Puntajes de similitud (Heladería Nevada):", ranked);

  const validMatches = ranked
    .filter((item) => item.score >= BUSINESS_RULES.MIN_SIMILARITY_SCORE)
    .slice(0, BUSINESS_RULES.TOP_K_RESULTS);

  if (validMatches.length === 0) {
    return { isAllowed: false, hasContext: false, context: "" };
  }

  return {
    isAllowed: true,
    hasContext: true,
    context: validMatches.map((m) => m.text).join("\n---\n")
  };
}