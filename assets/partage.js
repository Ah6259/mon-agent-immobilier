// Bouton rond « Partager » (règle commune § 8, 17/12/2026) : en-tête de TOUTES les pages de Mon agent (accueil, /ar/, video/).
// Menu de partage du téléphone, sinon WhatsApp ; clic compté « bouton/monagent-partager » (§ 90 : navigation, jamais une visite ; sans cookie,
// la page n'attend jamais le compteur ; aucun compteur pendant nos contrôles, § 45).
(function () {
  "use strict";
  function brancher() {
    var b = document.getElementById("partager");
    if (!b) return;
    var ar = document.documentElement.lang === "ar";
    b.addEventListener("click", function () {
      try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({path: "bouton/monagent-partager", title: "Partager", event: true}); } catch (e) { /* compteur absent */ }
      var adr = location.origin + location.pathname, titre = ar ? "وكيلي العقاري" : "Mon agent immobilier",
        texte = ar ? "ابحث عن عقارك في تونس بجملة واحدة:" : "Trouvez votre bien en Tunisie en une phrase :";
      function whatsapp() { window.open("https://wa.me/?text=" + encodeURIComponent(texte + " " + adr), "_blank", "noopener"); }
      if (navigator.share) navigator.share({title: titre, text: texte, url: adr}).catch(function (e) { if (!e || e.name !== "AbortError") whatsapp(); });
      else whatsapp();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", brancher); else brancher();
})();
