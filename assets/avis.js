/* § 86.5 (20/12/2026, règle générale d'Ahmed) : « Votre avis » -> service d'e-mails Clicvia (site « monagent » -> monagent@clicvia.com) ;
   Formspree seulement en secours. Textes dans la langue de la page. */
(function () {
  var f = document.getElementById("form-avis");
  if (!f) return;
  var AR = document.documentElement.lang === "ar", etat = f.querySelector(".avis-etat"), btn = f.querySelector("button");
  var T = { ok: ["Merci ! Votre message est bien envoyé.", "شكرًا! وصلتنا رسالتك."], err: ["Écrivez un e-mail valide et un message.", "اكتب بريدًا إلكترونيًا صحيحًا ورسالة."],
            panne: ["Envoi impossible pour le moment, réessayez plus tard.", "تعذّر الإرسال الآن، أعد المحاولة لاحقًا."] };
  function dire(k) { etat.textContent = T[k][AR ? 1 : 0]; etat.hidden = false; }
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var mail = String(f.email.value || "").trim(), texte = String(f.message.value || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail) || !texte) { dire("err"); return; }
    if (f._gotcha.value) { f.reset(); dire("ok"); return; }
    btn.disabled = true;
    var page = location.href.split("#")[0];
    fetch("https://api-email.clicvia.com/message", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ site: "monagent", email: mail, message: texte, page: page, _gotcha: "" }) })
      .catch(function () { return null; })
      .then(function (r) {
        if (r && r.ok) return r;
        return fetch("https://formspree.io/f/mwlpakqj", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ site: "Mon agent immobilier", email: mail, message: texte, page: page }) });
      })
      .then(function (r) { if (!r || !r.ok) throw new Error("envoi"); f.reset(); dire("ok"); })
      .catch(function () { dire("panne"); })
      .then(function () { btn.disabled = false; });
  });
})();
