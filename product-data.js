/**
 * ============================================
 * FICHIER PRODUIT — À MODIFIER POUR CHAQUE BIJOU
 * ============================================
 * Dupliquez ce fichier pour chaque nouveau bijou.
 * Ne modifiez QUE ce fichier, ne touchez jamais index.html.
 *
 * POUR CHAQUE NOUVEAU BIJOU :
 *  1. Dupliquer ce fichier (ex: bague-etoile.js)
 *  2. Dupliquer index.html
 *  3. Dans index.html, changer <script src="product-data.js">
 *     en <script src="bague-etoile.js">
 *  4. Modifier les données ci-dessous
 *  5. Déposer les images dans /images/ et les vidéos dans /videos/
 * ============================================
 */

const product = {

  // ——— IDENTITÉ DU BIJOU ———
  name:     "Émeraude Éclat",
  subtitle: "Un diamant coussin rayonnant, couronné d'émeraudes en feuilles",
  badge:    "Pièce Signature",

  // ——— MATIÈRES DISPONIBLES ———
  materials: {
    essentials:   "Essentials — Acier + zircon",
    signature:    "Signature — Acier 316L + moissanite",
    premium:      "Premium — Argent 925 + moissanite",
    fineJewelry:  "Fine Jewelry — Or 18k + diamant lab"
  },

  // ——— PRIX PAR MATIÈRE ———
  price: {
    essentials:  "69 €",
    signature:   "189 €",
    premium:     "490 €",
    fineJewelry: "1 490 € – 3 900 €"
  },

  // ——— LIENS D'ACHAT PAR MATIÈRE ———
  checkoutLinks: {
    essentials:  "https://elmire-mireli.myshopify.com/collections/all",
    signature:   "https://elmire-mireli.myshopify.com/collections/all",
    premium:     "https://elmire-mireli.myshopify.com/collections/all",
    fineJewelry: "https://elmire-mireli.myshopify.com/collections/all"
  },

  // ——— IMAGES PRODUIT ———
  images: [
    "images/emeraude-eclat-face.png"
  ],

  // ——— VIDÉOS PRODUIT (optionnel) ———
  videos: [],

  // ——— STORYTELLING ———
  story: {
    quote: "Émeraude Éclat est une ode à la nature et à la lumière — un diamant qui rayonne tel un soleil, encerclé d'émeraudes comme des feuilles précieuses.",

    blocks: [
      {
        title: "Inspiration",
        text:  "Né de l'équilibre entre modernité organique et élégance classique, Émeraude Éclat célèbre la vie, la croissance et l'harmonie. Ses contours ondulés doux et son halo asymétrique évoquent une feuille au soleil levant."
      },
      {
        title: "Symbolique",
        text:  "Le diamant central incarne la clarté et la force intérieure. Les neuf émeraudes en forme de gouttes, disposées en éventail asymétrique, apportent mouvement, lumière et le vert intense de la nature."
      },
      {
        title: "Fabrication",
        text:  "Montée à la main en or jaune 18 carats poli, chaque pièce est une pièce unique. L'anneau double assure confort et durabilité, pour un bijou fait pour être porté au quotidien comme pour les grands soirs."
      }
    ]
  },

  // ——— DÉTAILS TECHNIQUES ———
  details: {
    dimensions:  "16,6 × 13,2 mm — Anneau 2,2 × 2,4 mm — Tailles 48 à 60",
    weight:      "≈ 5,8 g (or jaune 18k)",
    finish:      "Poli haute brillance",
    fabrication: "Artisanale — pièce sur commande",
    care:        "Éviter le contact avec les produits chimiques et l'eau de mer. Conserver dans l'écrin fourni, à l'abri de la lumière.",
    shipping:    "Livraison sous 3 à 5 semaines — expédition assurée et signée",
    returns:     "Retour sous 14 jours — bijou non porté, écrin d'origine"
  }

};
