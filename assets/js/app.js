"use strict";

// MENU MOBILE
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function updateMenuLabel() {
  const lang = document.documentElement.lang === "en" ? "en" : "fr";
  const opened = navLinks.classList.contains("open");
  const label = lang === "en"
    ? (opened ? "Close menu" : "Open menu")
    : (opened ? "Fermer le menu" : "Ouvrir le menu");
  menuToggle.setAttribute("aria-label", label);
  menuToggle.setAttribute("title", label);
}

function setMenuOpen(opened) {
  navLinks.classList.toggle("open", opened);
  menuToggle.setAttribute("aria-expanded", String(opened));
  updateMenuLabel();
}

menuToggle.addEventListener("click", () => setMenuOpen(!navLinks.classList.contains("open")));
window.addEventListener("resize", () => {if(window.matchMedia("(min-width: 1001px)").matches)setMenuOpen(false);});
document.querySelectorAll(".nav-links a").forEach(link => link.addEventListener("click", () => setMenuOpen(false)));

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

document.addEventListener("click", event => {
  if (navLinks.classList.contains("open") && !navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
    setMenuOpen(false);
  }
});

// LANGUES OFFICIELLES : FRANÇAIS / ENGLISH
const languageSelector = document.getElementById("language");
languageSelector.addEventListener("change", () => applyLanguage(languageSelector.value));

// Générateur centralisé : garantit des retours à la ligne réels dans WhatsApp.
function buildWhatsAppUrl(lines) {
  const message = lines
    .map(line => String(line ?? "").replace(/\r\n?/g, "\n").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return "https://wa.me/243839111911?text=" + encodeURIComponent(message);
}

// FORMULAIRE WHATSAPP — MESSAGE DANS LA LANGUE ACTIVE
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", function(event) {
  event.preventDefault();
  const lang = document.documentElement.lang === "en" ? "en" : "fr";
  const t = copy[lang];
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const requestType = document.getElementById("requestType");
  const subject = document.getElementById("subject");
  const timeline = document.getElementById("timeline");
  const budget = document.getElementById("budget");
  const message = document.getElementById("message").value.trim();
  const consent = document.getElementById("privacyConsent").checked;
  const status = document.getElementById("formStatus");
  if (!name || !requestType.value || !subject.value || !message || !consent) {
    status.textContent = t.required;
    return;
  }
  const url = buildWhatsAppUrl([
    t.greeting,"",t.name+" : "+name,email ? t.email+" : "+email : "",
    t.requestType+" : "+requestType.options[requestType.selectedIndex].text,
    t.area+" : "+subject.options[subject.selectedIndex].text,
    t.timeline+" : "+(timeline.value ? timeline.options[timeline.selectedIndex].text : t.notSpecified),
    t.budget+" : "+(budget.value ? budget.options[budget.selectedIndex].text : t.notSpecified),
    t.project+" : "+message
  ]);
  status.textContent = t.prepared;
  window.open(url,"_blank","noopener,noreferrer");
});

// HKÏNG PRONET — INTERACTION DES SERVICES
document.querySelectorAll(".service-card").forEach((card, index) => {
  const title = card.querySelector("h3");
  const list = card.querySelector("ul");

  if (!title || !list) return;

  // Bouton de découverte
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "service-toggle";
  toggle.textContent = "Découvrir les prestations";
  toggle.setAttribute("aria-expanded", "false");

  // Zone de détails
  const details = document.createElement("div");
  details.className = "service-details";
  details.id = "serviceDetails" + (index + 1);
  details.hidden = true;
  toggle.setAttribute("aria-controls", details.id);

  const heading = document.createElement("h4");
  heading.id = "serviceDetailsHeading" + (index + 1);
  heading.textContent = "Comment pouvons-nous vous accompagner ?";
  details.setAttribute("aria-labelledby", heading.id);
  details.appendChild(heading);

  // Préparation des demandes WhatsApp
  list.querySelectorAll("li").forEach(item => {
    const serviceName = item.textContent.trim();

    const serviceRow = document.createElement("div");
    serviceRow.className = "service-detail-item";

    const serviceText = document.createElement("p");
    serviceText.textContent = serviceName;

    const request = document.createElement("a");
    request.className = "service-request";
    request.textContent = "Demander ce service";
    request.href =
      "https://wa.me/243839111911?text=" +
      encodeURIComponent(
        "Bonjour HKïng ProNet,\n\nJe souhaite obtenir des informations sur le service suivant :\n" +
        "Catégorie : " + titles[index] + "\n" +
        "Service : " + serviceName +
        "\n\nMerci de me contacter."
      );
    request.target = "_blank";
    request.rel = "noopener noreferrer";

    serviceRow.appendChild(serviceText);
    serviceRow.appendChild(request);
    details.appendChild(serviceRow);
  });

  toggle.addEventListener("click", () => {
    const willOpen = details.hidden;

    // Fermer les autres catégories
    document.querySelectorAll(".service-details").forEach(panel => {
      panel.hidden = true;
    });

    document.querySelectorAll(".service-toggle").forEach(button => {
      button.setAttribute("aria-expanded", "false");
      button.textContent = "Découvrir les prestations";
    });

    details.hidden = !willOpen;
    toggle.setAttribute("aria-expanded", String(willOpen));
    toggle.textContent = willOpen
      ? "Fermer les prestations"
      : "Découvrir les prestations";
  });

  list.hidden = true;
  card.appendChild(toggle);
  card.appendChild(details);
});
  

const copy = {
fr: {
nav:["Accueil","Services","Catalogue","Comparateur","Méthode","À propos","Nos valeurs","Engagements","Contact"],
eyebrow:"L'innovation au service de vos ambitions",
hero:["Connecter les idées.","Concevoir l’avenir."],
heroText:"HKïng ProNet accompagne les particuliers, entrepreneurs, entreprises, organisations et institutions à travers des solutions technologiques, numériques, créatives et professionnelles.",
heroButtons:["Découvrir nos services →","Démarrer un projet"],
stats:["Technologie","Créativité","Communication","Business"],
methodTag:"Notre méthode",methodTitle:"De la demande à la décision : une démarche lisible.",
methodIntro:"Nous clarifions le besoin, définissons les critères utiles et examinons les options disponibles. Toute comparaison dépend d'informations suffisantes et vérifiables.",
methodSteps:[["Clarifier l'objectif","Nous précisons le besoin, le contexte, les contraintes et le résultat attendu."],["Définir les critères","Nous établissons les priorités : qualité, couverture, coût total et sécurité."],["Comparer les options","Nous confrontons les offres lorsque des informations suffisantes, datées et vérifiables sont disponibles."],["Préparer la suite","Nous clarifions le périmètre, les points à confirmer et les prochaines étapes."]],
methodNote:"Pas de classement artificiel : une recommandation n'est pertinente que si les informations sont suffisantes et vérifiables.",
trustTag:"Nos engagements",trustTitle:"La confiance se construit par des pratiques claires.",
trustIntro:"Des règles simples pour protéger vos informations et éviter les promesses difficiles à vérifier.",
trust:[["Confidentialité","Nous demandons uniquement les informations utiles. Ne partagez jamais de mots de passe, codes de vérification ou données de paiement."],["Transparence","Aucun tarif, classement ou niveau de qualité n'est présenté comme vérifié sans éléments suffisants."],["Contrôle de l'utilisateur","Le message WhatsApp est préparé, pas envoyé automatiquement : vous pouvez le relire et le modifier avant l'envoi."]],
serviceTag:"Nos domaines d'expertise",
serviceTitle:"Des solutions pensées pour faire progresser vos projets.",
serviceIntro:"Une approche transversale qui associe technologie, communication, créativité et accompagnement professionnel.",
names:["Technologie & Digital","Communication & Médias","Design & Créativité","Business & Services"],
descriptions:["Des outils numériques adaptés aux besoins des particuliers et des structures professionnelles.","Des stratégies et supports pour renforcer votre présence et transmettre efficacement vos messages.","Une identité visuelle cohérente pour donner une dimension distinctive à vos projets et à votre marque.","Des solutions d'accompagnement pour structurer, présenter et développer vos initiatives."],
items:[
["Création et développement de sites web","Solutions informatiques et digitales","Assistance et accompagnement informatique","Automatisation et outils de productivité","Conseil en transformation numérique"],
["Communication institutionnelle","Gestion et stratégie des réseaux sociaux","Création de contenus numériques","Rédaction professionnelle","Production et valorisation médiatique"],
["Identité visuelle et conception graphique","Création de logos et supports visuels","Design publicitaire et promotionnel","Présentations professionnelles","Création de supports numériques"],
["Accompagnement de projets","Conseil et organisation professionnelle","Documents et présentations d'entreprise","Solutions de visibilité commerciale","Collaboration et mise en relation"]],
discover:"Découvrir les prestations",close:"Fermer les prestations",details:"Comment pouvons-nous vous accompagner ?",request:"Demander ce service",
aboutTag:"Qui sommes-nous ?",aboutTitle:"Une vision moderne, une ambition sans frontières.",
aboutPanel:"Une vision : rendre les possibilités du numérique accessibles et utiles aux ambitions professionnelles.",
about:["HKïng ProNet est une marque orientée vers les solutions numériques, technologiques, créatives et professionnelles.","Notre approche repose sur l'écoute, l'analyse des besoins, la conception de solutions adaptées et la recherche constante de qualité.","Nous souhaitons contribuer à la modernisation des pratiques, à la valorisation des initiatives et à la création de nouvelles opportunités."],
aboutButton:"Parlons de votre projet →",valuesTag:"Notre engagement",valuesTitle:"Les principes qui orientent notre travail.",
values:[["Innovation","Explorer des approches modernes pour répondre aux défis d'aujourd'hui et de demain."],["Professionnalisme","Privilégier la rigueur, la qualité et le respect des engagements définis avec chaque client."],["Accessibilité","Concevoir des solutions compréhensibles, adaptées aux besoins et aux moyens disponibles."]],
contactTag:"Entrons en contact",contactTitle:"Votre prochaine idée mérite une solution.",contactIntro:"Présentez-nous votre besoin. Nous pourrons échanger sur votre projet et étudier les possibilités de collaboration.",
contactLabels:["WHATSAPP PROFESSIONNEL","COURRIER ÉLECTRONIQUE","DISPONIBILITÉ"],availability:"Sur demande et selon les projets",
form:["Votre nom ou organisation","Votre adresse e-mail (facultatif)","Décrivez brièvement votre projet...","Préparer ma demande sur WhatsApp →","Le site ne stocke pas votre demande. Un message prérempli s'ouvrira dans WhatsApp ; vous pourrez le relire et le modifier avant de l'envoyer. Les champs délai, budget et e-mail sont facultatifs."],
consent:"J'accepte d'ouvrir WhatsApp avec les informations saisies afin de les vérifier avant de les envoyer à HKïng ProNet.",
consentLink:"Politique de confidentialité",
prepared:"Votre message est prêt. Vérifiez-le dans WhatsApp avant de l'envoyer.",
requestTypes:["Nature de votre demande","Demande d'information","Demande de devis","Collaboration","Partenariat"],
options:["Domaine qui vous intéresse","Technologie & Digital","Communication & Médias","Design & Créativité","Business & Services","Autre demande"],
timelines:["Délai envisagé (facultatif)","Dès que possible","Dans les deux semaines","Dans le mois","Dans 1 à 3 mois","Flexible / À définir"],
budgets:["Budget indicatif (facultatif)","Moins de 100 USD","100 à 500 USD","500 à 1 000 USD","1 000 à 5 000 USD","Plus de 5 000 USD","À définir / Besoin de conseil"],
footer:["Accueil","Services","Comparateur","À propos","Contact","Engagements","Confidentialité","Conditions"],rights:"Tous droits réservés.",
greeting:"Bonjour HKïng ProNet,",name:"Nom",email:"E-mail",requestType:"Type de demande",area:"Domaine",timeline:"Délai souhaité",budget:"Budget indicatif",notSpecified:"Non précisé",project:"Projet",required:"Veuillez compléter les champs obligatoires."
},
en: {
nav:["Home","Services","Directory","Compare","Method","About","Our values","Commitments","Contact"],
eyebrow:"Innovation serving your ambitions",
hero:["Connect ideas.","Shape the future."],
heroText:"HKïng ProNet supports individuals, entrepreneurs, businesses, organizations and institutions through technological, digital, creative and professional solutions.",
heroButtons:["Explore our services →","Start a project"],
stats:["Technology","Creativity","Communication","Business"],
methodTag:"Our method",methodTitle:"From request to decision: a clear process.",
methodIntro:"We clarify the need, define useful criteria and review available options. Any comparison depends on sufficient, verifiable information.",
methodSteps:[["Clarify the objective","We define the need, context, constraints and expected outcome."],["Set the criteria","We establish priorities: quality, coverage, total cost and security."],["Compare the options","We compare offers only when sufficient, dated and verifiable information is available."],["Plan the next step","We clarify the scope, remaining questions and practical next steps."]],
methodNote:"No artificial rankings: a recommendation is meaningful only when the available information is sufficient and verifiable.",
trustTag:"Our commitments",trustTitle:"Trust is built through clear practices.",
trustIntro:"Straightforward rules to protect your information and avoid claims that cannot be verified.",
trust:[["Privacy","We ask only for information needed to understand your request. Never share passwords, verification codes or payment details."],["Transparency","No price, ranking or quality level is presented as verified without sufficient supporting information."],["Your control","The WhatsApp message is prepared, not sent automatically: you can review and edit it before sending."]],
serviceTag:"Our areas of expertise",
serviceTitle:"Solutions designed to move your projects forward.",
serviceIntro:"A cross-disciplinary approach combining technology, communication, creativity and professional support.",
names:["Technology & Digital","Communication & Media","Design & Creativity","Business & Services"],
descriptions:["Digital tools tailored to the needs of individuals and professional organizations.","Strategies and communication materials to strengthen your presence and deliver your message effectively.","A consistent visual identity that gives your projects and brand a distinctive character.","Support solutions to structure, present and develop your initiatives."],
items:[
["Website design and development","IT and digital solutions","IT assistance and support","Automation and productivity tools","Digital transformation consulting"],
["Institutional communication","Social media management and strategy","Digital content creation","Professional writing","Media production and promotion"],
["Visual identity and graphic design","Logo and visual material creation","Advertising and promotional design","Professional presentations","Digital media creation"],
["Project support","Professional consulting and organization","Business documents and presentations","Commercial visibility solutions","Collaboration and networking"]],
discover:"Explore services",close:"Close services",details:"How can we support you?",request:"Request this service",
aboutTag:"Who are we?",aboutTitle:"A modern vision, a borderless ambition.",
aboutPanel:"A vision: making the possibilities of digital technology accessible and useful to professional ambitions.",
about:["HKïng ProNet is a brand focused on digital, technological, creative and professional solutions.","Our approach is based on listening, needs analysis, designing tailored solutions and continuously pursuing quality.","We aim to contribute to modern practices, showcase initiatives and create new opportunities."],
aboutButton:"Let's discuss your project →",valuesTag:"Our commitment",valuesTitle:"The principles that guide our work.",
values:[["Innovation","Explore modern approaches to meet today's and tomorrow's challenges."],["Professionalism","Prioritize rigor, quality and respect for commitments made with every client."],["Accessibility","Design clear solutions adapted to needs and available resources."]],
contactTag:"Get in touch",contactTitle:"Your next idea deserves a solution.",contactIntro:"Tell us what you need. We can discuss your project and explore opportunities for collaboration.",
contactLabels:["PROFESSIONAL WHATSAPP","EMAIL","AVAILABILITY"],availability:"Upon request and depending on the project",
form:["Your name or organization","Your email address (optional)","Briefly describe your project...","Prepare my request in WhatsApp →","This site does not store your request. A pre-filled message will open in WhatsApp; you can review and edit it before sending. Email, timeline and budget are optional."],
consent:"I agree to open WhatsApp with the information entered so I can review it before sending it to HKïng ProNet.",
consentLink:"Privacy policy",
prepared:"Your message is ready. Review it in WhatsApp before sending.",
requestTypes:["Type of enquiry","Request for information","Request a quote","Collaboration","Partnership"],
options:["Select an area of interest","Technology & Digital","Communication & Media","Design & Creativity","Business & Services","Other enquiry"],
timelines:["Expected timeline (optional)","As soon as possible","Within two weeks","Within one month","Within 1 to 3 months","Flexible / To be discussed"],
budgets:["Indicative budget (optional)","Under USD 100","USD 100–500","USD 500–1,000","USD 1,000–5,000","Over USD 5,000","To be discussed / Need guidance"],
footer:["Home","Services","Compare","About","Contact","Commitments","Privacy","Terms"],rights:"All rights reserved.",
greeting:"Hello HKïng ProNet,",name:"Name",email:"Email",requestType:"Enquiry type",area:"Area",timeline:"Expected timeline",budget:"Indicative budget",notSpecified:"Not specified",project:"Project",required:"Please complete all required fields."
}
};

function applyLanguage(language) {
  const lang=language==="en"?"en":"fr",t=copy[lang];
  document.documentElement.lang=lang;
  languageSelector.value=lang;
  languageSelector.setAttribute("aria-label",lang==="en"?"Choose a language":"Choisir une langue");
  const put=(selector,value)=>{const el=document.querySelector(selector);if(el)el.textContent=String(value??"");};
  const nav=document.querySelector(".primary-nav");
  if(nav)nav.setAttribute("aria-label",lang==="en"?"Main navigation":"Navigation principale");
  document.querySelectorAll("#navLinks a").forEach((el,i)=>{if(t.nav[i])el.textContent=t.nav[i];});
  put("#skipLink",lang==="en"?"Skip to main content":"Passer au contenu principal");
  document.querySelectorAll(".logo").forEach(el=>el.setAttribute("aria-label",lang==="en"?"HKïng ProNet home":"HKïng ProNet accueil"));

  put(".hero .eyebrow",t.eyebrow);
  const hero=document.querySelector(".hero h1");
  if(hero){if(hero.firstChild)hero.firstChild.textContent=t.hero[0];const accent=hero.querySelector("span");if(accent)accent.textContent=t.hero[1];}
  put(".hero-content > p",t.heroText);
  document.querySelectorAll(".hero-buttons a").forEach((el,i)=>{if(t.heroButtons[i])el.textContent=t.heroButtons[i];});
  document.querySelectorAll(".hero-bottom span").forEach((el,i)=>{const node=el.lastChild;if(node&&t.stats[i])node.textContent=" "+t.stats[i];});

  put("#services .section-tag",t.serviceTag);put("#services .section-head h2",t.serviceTitle);put("#services .section-head p",t.serviceIntro);
  document.querySelectorAll(".service-card").forEach((card,i)=>{
    const h=card.querySelector("h3"),p=card.querySelector("p");if(h)h.textContent=t.names[i];if(p)p.textContent=t.descriptions[i];
    card.querySelectorAll("ul li").forEach((li,j)=>{if(t.items[i]&&t.items[i][j])li.textContent=t.items[i][j];});
    const toggle=card.querySelector(".service-toggle");
    if(toggle){const open=toggle.getAttribute("aria-expanded")==="true";toggle.textContent=open?t.close:t.discover;toggle.setAttribute("aria-label",open?t.close:t.discover);}
    const panel=card.querySelector(".service-details");
    if(panel){const ph=panel.querySelector("h4");if(ph)ph.textContent=t.details;
      panel.querySelectorAll(".service-detail-item").forEach((row,j)=>{
        const p=row.querySelector("p"),a=row.querySelector("a"),name=t.items[i]&&t.items[i][j]?t.items[i][j]:"";
        if(p)p.textContent=name;
        if(a){a.textContent=t.request;a.href=buildWhatsAppUrl([t.greeting,"",(lang==="en"?"Category: ":"Catégorie : ")+t.names[i],(lang==="en"?"Service: ":"Service : ")+name,"",lang==="en"?"Please contact me with more information.":"Merci de me contacter avec plus d'informations."]);}
      });
    }
  });

  put("#methode .section-tag",t.methodTag);put("#methode .section-head h2",t.methodTitle);put("#methode .section-head p",t.methodIntro);
  document.querySelectorAll("#methode .method-step").forEach((card,i)=>{const h=card.querySelector("h3"),p=card.querySelector("p");if(t.methodSteps[i]){if(h)h.textContent=t.methodSteps[i][0];if(p)p.textContent=t.methodSteps[i][1];}});
  put("#methode .method-note",t.methodNote);

  put(".about-panel p",t.aboutPanel);put(".about-copy .section-tag",t.aboutTag);put(".about-copy h2",t.aboutTitle);
  document.querySelectorAll(".about-copy > p").forEach((el,i)=>{if(t.about[i])el.textContent=t.about[i];});
  put(".about-copy .btn",t.aboutButton);
  put("#valeurs .section-tag",t.valuesTag);put("#valeurs .section-head h2",t.valuesTitle);
  document.querySelectorAll(".values-grid .value").forEach((card,i)=>{const h=card.querySelector("h3"),p=card.querySelector("p");if(t.values[i]){if(h)h.textContent=t.values[i][0];if(p)p.textContent=t.values[i][1];}});
  put("#engagements .section-tag",t.trustTag);put("#engagements .section-head h2",t.trustTitle);put("#engagements .section-head p",t.trustIntro);
  document.querySelectorAll("#engagements .trust-card").forEach((card,i)=>{const h=card.querySelector("h3"),p=card.querySelector("p");if(t.trust[i]){if(h)h.textContent=t.trust[i][0];if(p)p.textContent=t.trust[i][1];}});

  put(".contact-info .section-tag",t.contactTag);put(".contact-info h2",t.contactTitle);put(".contact-info > p",t.contactIntro);
  document.querySelectorAll(".contact-detail").forEach((el,i)=>{const h=el.querySelector("strong");if(h&&t.contactLabels[i])h.textContent=t.contactLabels[i];});
  put(".availability-copy",t.availability);

  const form=document.getElementById("contactForm");
  if(form){
    [["name",t.form[0]],["email",t.form[1]],["message",t.form[2]]].forEach(([id,label])=>{
      const field=document.getElementById(id),hidden=document.querySelector("label[for='"+id+"']");
      if(field){field.placeholder=label;field.setAttribute("aria-label",label);}if(hidden)hidden.textContent=label;
    });
    [["requestType",t.requestTypes],["subject",t.options],["timeline",t.timelines],["budget",t.budgets]].forEach(([id,options])=>{
      const field=document.getElementById(id);if(!field)return;
      field.querySelectorAll("option").forEach((op,i)=>{if(options[i])op.textContent=options[i];});
      field.setAttribute("aria-label",options[0]);const label=document.querySelector("label[for='"+id+"']");if(label)label.textContent=options[0];
    });
    put("#privacyNotice",t.form[4]);put("#consentText",t.consent);put("#consentLink",t.consentLink);put("#formStatus","");
    const submit=form.querySelector("button[type=submit]");if(submit)submit.textContent=t.form[3];
  }

  document.querySelectorAll(".footer-links a").forEach((el,i)=>{if(t.footer[i])el.textContent=t.footer[i];});
  put("#rightsText",t.rights);put("#year",String(new Date().getFullYear()));
  const whatsapp=document.querySelector(".whatsapp");
  if(whatsapp){const label=lang==="en"?"Contact HKïng ProNet on WhatsApp":"Contacter HKïng ProNet sur WhatsApp";whatsapp.setAttribute("aria-label",label);whatsapp.setAttribute("title",label);}
  document.title="HKïng ProNet | "+(lang==="fr"?"Innovation, Technologie & Solutions":"Innovation, Technology & Solutions");
  const descriptions={fr:"HKïng ProNet : solutions technologiques, digitales, communication, design et services professionnels.",en:"HKïng ProNet: technology, digital, communication, design and professional solutions."};
  const desc=document.querySelector('meta[name="description"]'),og=document.querySelector('meta[property="og:description"]'),tw=document.querySelector('meta[name="twitter:description"]');
  if(desc)desc.content=descriptions[lang];if(og)og.content=descriptions[lang];if(tw)tw.content=descriptions[lang];
  try{localStorage.setItem("hking-pronet-language",lang);}catch(error){/* Keep the selected language for this page session. */}
}
function initialLanguage(){
 try{const saved=localStorage.getItem("hking-pronet-language");if(saved==="fr"||saved==="en")return saved;}catch(error){}
 const preferences=[...(navigator.languages||[]),navigator.language||"fr"];
 for(const preference of preferences){
  const locale=String(preference).toLowerCase();
  if(locale.startsWith("en"))return "en";
  if(locale.startsWith("fr"))return "fr";
 }
 return "fr";
}

// ANNÉE AUTOMATIQUE
document.getElementById("year").textContent = new Date().getFullYear();
applyLanguage(initialLanguage());