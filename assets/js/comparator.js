"use strict";

const messages = {
  fr: {
    skip:"Passer au contenu principal",backHome:"Retour au site",languageLabel:"Choisir une langue",
    eyebrow:"OUTIL D'AIDE À LA DÉCISION",heroTitle:"Comparez les offres. Décidez sur des critères clairs.",
    heroIntro:"Un espace de comparaison pour examiner jusqu'à trois offres technologiques selon vos priorités, à partir des informations que vous fournissez.",
    noticeTitle:"Transparence avant tout",noticeText:"HKïng ProNet ne préremplit pas de fournisseurs, de prix ou de notes fictifs. Les notes sont saisies par vous ; les liens sources ne sont pas vérifiés automatiquement. Le résultat est un calcul indicatif, pas une certification ni une recommandation indépendante.",
    workspaceTag:"VOTRE COMPARAISON",workspaceTitle:"Construisez une comparaison pertinente.",workspaceIntro:"Pour obtenir un résultat utile, comparez le même type de service, avec un périmètre, une devise et une période de facturation identiques.",
    scopeLegend:"1. Définir le besoin",serviceLabel:"Catégorie de service",servicePlaceholder:"Sélectionner une catégorie",
    serviceHosting:"Hébergement web",serviceDomain:"Nom de domaine",serviceCloud:"Cloud et stockage",serviceConnectivity:"Connectivité Internet",serviceCyber:"Cybersécurité",serviceSoftware:"Logiciels et outils",
    currencyLabel:"Devise commune",periodLabel:"Période de facturation commune",periodMonthly:"Mensuelle",periodAnnual:"Annuelle",periodOneoff:"Paiement unique",
    scopeLabel:"Périmètre exact à comparer",scopePlaceholder:"Ex. : hébergement d'un site vitrine avec certificat SSL",scopeHelp:"Décrivez les caractéristiques attendues afin d'éviter de comparer des offres différentes.",
    weightsLegend:"2. Définir vos priorités",weightsIntro:"Ajustez l'importance de chaque critère. Les pondérations seront normalisées automatiquement pour le calcul.",
    quality:"Qualité",coverage:"Couverture",cost:"Coût total",security:"Sécurité",ratingNote:"Pour chaque prestataire, attribuez vous-même une note de 1 à 5 en vous appuyant sur les informations disponibles. Le site ne crée pas ces notes à votre place.",
    providersLegend:"3. Saisir les offres",providersIntro:"Ajoutez au moins deux offres comparables. La troisième est facultative. Utilisez les coûts complets lorsque vous les connaissez.",
    providerOne:"Prestataire A",providerTwo:"Prestataire B",providerThree:"Prestataire C",optional:"FACULTATIF",providerName:"Nom du prestataire",priceLabel:"Prix total comparable",
    qualityScore:"Qualité (1–5)",coverageScore:"Couverture (1–5)",securityScore:"Sécurité (1–5)",chooseScore:"Choisir",
    sourceLabel:"Lien vers l'offre ou la source (facultatif)",sourcePlaceholder:"https://...",dateLabel:"Date de vérification de vos informations",notesLabel:"Notes et limites (facultatif)",
    compareButton:"Calculer la comparaison →",resetButton:"Réinitialiser",footerHome:"Accueil",footerServices:"Services",footerCatalogue:"Catalogue",footerPrivacy:"Confidentialité",footerTerms:"Conditions",rights:"Tous droits réservés.",
    resultTitle:"Résultat de votre comparaison",resultNote:"Le score global résulte des pondérations choisies et des notes saisies. Il ne représente pas un audit technique ou une validation par HKïng ProNet.",
    bestScore:"Meilleur score selon vos critères",tableCriterion:"Critère",tableCost:"Coût saisi",tableQuality:"Qualité saisie",tableCoverage:"Couverture saisie",tableSecurity:"Sécurité saisie",tableTotal:"Score pondéré",
    scoreMethod:"Méthode de calcul : le coût le plus bas reçoit 5/5 ; les autres scores de coût sont calculés au prorata (prix le plus bas ÷ prix de l'offre × 5). Les autres notes sont celles que vous avez saisies. Les pondérations sont ramenées à 100 %.",
    sourceProvided:"Source fournie — non vérifiée automatiquement",sourceMissing:"Aucune source fournie",checkedDate:"Date déclarée par l'utilisateur : ",
    noNotes:"Aucune note complémentaire.",whatsappButton:"Demander un examen à HKïng ProNet sur WhatsApp →",footerWarning:"Les résultats sont calculés dans votre navigateur. Aucune offre ni note n'est enregistrée ou transmise par le simple fait de comparer. Le lien WhatsApp ne s'ouvre que lorsque vous cliquez dessus ; vous pourrez relire le message avant de l'envoyer.",
    errThird:"La troisième offre est commencée : complétez son nom, son prix et ses trois notes, ou effacez ses champs.",errWeights:"Attribuez une pondération à au moins un critère.",errProvider:"Vérifiez le nom, le prix et les trois notes de chaque offre.",errSource:"Le lien source doit commencer par http:// ou https://.",errCount:"Saisissez au moins deux offres."
  },
  en: {
    skip:"Skip to main content",backHome:"Back to website",languageLabel:"Choose a language",
    eyebrow:"DECISION-SUPPORT TOOL",heroTitle:"Compare offers. Decide using clear criteria.",
    heroIntro:"A comparison workspace to examine up to three technology offers against your priorities, using the information you provide.",
    noticeTitle:"Transparency comes first",noticeText:"HKïng ProNet does not prefill fictional providers, prices or ratings. You enter the ratings; source links are not checked automatically. The result is an indicative calculation, not a certification or independent recommendation.",
    workspaceTag:"YOUR COMPARISON",workspaceTitle:"Build a meaningful comparison.",workspaceIntro:"For a useful result, compare the same type of service, with the same scope, currency and billing period.",
    scopeLegend:"1. Define the requirement",serviceLabel:"Service category",servicePlaceholder:"Select a category",
    serviceHosting:"Web hosting",serviceDomain:"Domain name",serviceCloud:"Cloud and storage",serviceConnectivity:"Internet connectivity",serviceCyber:"Cybersecurity",serviceSoftware:"Software and tools",
    currencyLabel:"Shared currency",periodLabel:"Shared billing period",periodMonthly:"Monthly",periodAnnual:"Annual",periodOneoff:"One-time payment",
    scopeLabel:"Exact scope to compare",scopePlaceholder:"E.g. : hosting for a business website with an SSL certificate",scopeHelp:"Describe the required features so that unlike offers are not compared.",
    weightsLegend:"2. Set your priorities",weightsIntro:"Adjust the importance of each criterion. Weights are automatically normalised for the calculation.",
    quality:"Quality",coverage:"Coverage",cost:"Total cost",security:"Security",ratingNote:"For each provider, enter your own rating from 1 to 5 based on the information available. The website does not generate these ratings for you.",
    providersLegend:"3. Enter the offers",providersIntro:"Add at least two comparable offers. The third is optional. Use full costs where you know them.",
    providerOne:"Provider A",providerTwo:"Provider B",providerThree:"Provider C",optional:"OPTIONAL",providerName:"Provider name",priceLabel:"Comparable total price",
    qualityScore:"Quality (1–5)",coverageScore:"Coverage (1–5)",securityScore:"Security (1–5)",chooseScore:"Choose",
    sourceLabel:"Offer or source link (optional)",sourcePlaceholder:"https://...",dateLabel:"Date you checked the information",notesLabel:"Notes and limitations (optional)",
    compareButton:"Calculate comparison →",resetButton:"Reset",footerHome:"Home",footerServices:"Services",footerCatalogue:"Directory",footerPrivacy:"Privacy",footerTerms:"Terms",rights:"All rights reserved.",
    resultTitle:"Your comparison result",resultNote:"The overall score is based on the selected weights and the ratings you entered. It is not a technical audit or validation by HKïng ProNet.",
    bestScore:"Highest score under your criteria",tableCriterion:"Criterion",tableCost:"Entered cost",tableQuality:"Entered quality",tableCoverage:"Entered coverage",tableSecurity:"Entered security",tableTotal:"Weighted score",
    scoreMethod:"Calculation method: the lowest price receives 5/5; other cost scores are proportional (lowest price ÷ offer price × 5). The other ratings are the ones you entered. Weights are normalised to 100%.",
    sourceProvided:"Source provided — not automatically verified",sourceMissing:"No source provided",checkedDate:"Date declared by the user: ",
    noNotes:"No additional notes.",whatsappButton:"Request a review from HKïng ProNet on WhatsApp →",footerWarning:"Results are calculated in your browser. No offer or rating is stored or transmitted simply by comparing. The WhatsApp link opens only when you click it; you can review the message before sending.",
    errThird:"The third offer has been started: complete its name, price and three ratings, or clear its fields.",errWeights:"Assign a weight to at least one criterion.",errProvider:"Check the name, price and three ratings for each offer.",errSource:"The source link must start with http:// or https://.",errCount:"Enter at least two offers."
  }
};

const languageSelect = document.getElementById("compareLanguage");
const form = document.getElementById("compareForm");
const status = document.getElementById("compareStatus");
const results = document.getElementById("compareResults");
const weightIds = ["weightQuality", "weightCoverage", "weightCost", "weightSecurity"];
let currentLanguage = "fr";
let lastComparison = null;

function text(key) {
  return messages[currentLanguage][key] || key;
}

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem("hking-pronet-language");
    if (saved === "fr" || saved === "en") return saved;
  } catch (error) {
    // Continue with the browser language when storage is unavailable.
  }
  const preferences = [...(navigator.languages || []), navigator.language || "fr"];
  for (const preference of preferences) {
    const locale = String(preference).toLowerCase();
    if (locale.startsWith("en")) return "en";
    if (locale.startsWith("fr")) return "fr";
  }
  return "fr";
}

function applyLanguage(language) {
  currentLanguage = language === "en" ? "en" : "fr";
  document.documentElement.lang = currentLanguage;
  languageSelect.value = currentLanguage;
  languageSelect.setAttribute("aria-label", text("languageLabel"));
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.getAttribute("data-i18n");
    if (messages[currentLanguage][key] !== undefined) element.textContent = text(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.getAttribute("data-i18n-placeholder");
    if (messages[currentLanguage][key] !== undefined) element.placeholder = text(key);
  });
  try {
    localStorage.setItem("hking-pronet-language", currentLanguage);
  } catch (error) {
    // The selected language remains active for this page session.
  }
  updateWeightOutputs();
  if (lastComparison) renderResults(lastComparison);
  document.title = currentLanguage === "fr"
    ? "Comparateur intelligent | HKïng ProNet"
    : "Smart comparison tool | HKïng ProNet";
}

function updateWeightOutputs() {
  weightIds.forEach(id => {
    const output = document.getElementById(id + "Value");
    const input = document.getElementById(id);
    if (output && input) output.value = input.value + "%";
  });
}

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined && value !== null) node.textContent = String(value);
  return node;
}

function getProvider(index) {
  const prefix = "provider" + index;
  const name = document.getElementById(prefix + "Name").value.trim();
  const price = Number(document.getElementById(prefix + "Price").value);
  const quality = Number(document.getElementById(prefix + "Quality").value);
  const coverage = Number(document.getElementById(prefix + "Coverage").value);
  const security = Number(document.getElementById(prefix + "Security").value);
  const source = document.getElementById(prefix + "Source").value.trim();
  const checkedAt = document.getElementById(prefix + "Date").value;
  const notes = document.getElementById(prefix + "Notes").value.trim();
  return { name, price, quality, coverage, security, source, checkedAt, notes };
}

function collectComparison() {
  const providers = [getProvider(1), getProvider(2)];
  const third = getProvider(3);
  const thirdFields = [
    "provider3Name", "provider3Price", "provider3Quality",
    "provider3Coverage", "provider3Security", "provider3Source",
    "provider3Date", "provider3Notes"
  ];
  const thirdStarted = thirdFields.some(id => document.getElementById(id).value.trim() !== "");
  if (thirdStarted) {
    if (!third.name || !Number.isFinite(third.price) || third.price <= 0 ||
        ![third.quality, third.coverage, third.security].every(value => Number.isInteger(value) && value >= 1 && value <= 5)) {
      throw new Error(text("errThird"));
    }
    providers.push(third);
  }

  const sourcePattern = /^https?:\/\//i;
  for (const provider of providers) {
    if (!provider.name || !Number.isFinite(provider.price) || provider.price <= 0 ||
        ![provider.quality, provider.coverage, provider.security].every(value => Number.isInteger(value) && value >= 1 && value <= 5)) {
      throw new Error(text("errProvider"));
    }
    if (provider.source && !sourcePattern.test(provider.source)) throw new Error(text("errSource"));
  }

  const weights = weightIds.map(id => Number(document.getElementById(id).value));
  const weightTotal = weights.reduce((sum, value) => sum + value, 0);
  if (weightTotal <= 0) throw new Error(text("errWeights"));

  const lowestPrice = Math.min(...providers.map(provider => provider.price));
  const criteria = ["quality", "coverage", "cost", "security"];
  providers.forEach(provider => {
    provider.costScore = (lowestPrice / provider.price) * 5;
    const scores = [provider.quality, provider.coverage, provider.costScore, provider.security];
    provider.weightedScore = scores.reduce((sum, score, index) => sum + score * weights[index], 0) / weightTotal;
  });
  providers.sort((a, b) => b.weightedScore - a.weightedScore);

  return {
    serviceKey: document.getElementById("serviceType").value,
    scope: document.getElementById("serviceScope").value.trim(),
    currency: document.getElementById("currency").value,
    periodKey: document.getElementById("billingCycle").value,
    weights: weights.map(value => (value / weightTotal) * 100),
    providers
  };
}

function currentServiceLabel(key) {
  const serviceKeys = {
    hosting: "serviceHosting", domain: "serviceDomain", cloud: "serviceCloud",
    connectivity: "serviceConnectivity", cybersecurity: "serviceCyber", software: "serviceSoftware"
  };
  return text(serviceKeys[key] || "serviceLabel");
}

function currentPeriodLabel(key) {
  const periodKeys = { monthly: "periodMonthly", annual: "periodAnnual", oneoff: "periodOneoff" };
  return text(periodKeys[key] || "periodLabel");
}

function formatPrice(price, currency) {
  return new Intl.NumberFormat(currentLanguage === "fr" ? "fr-FR" : "en-US", {
    style: "currency", currency, maximumFractionDigits: 2
  }).format(price);
}

function renderResults(data) {
  results.replaceChildren();
  const heading = element("h2", "", text("resultTitle"));
  heading.id = "resultsTitle";
  results.appendChild(heading);
  results.appendChild(element("p", "results-note", text("resultNote")));

  const winner = data.providers[0];
  results.appendChild(element("p", "result-lead",
    text("bestScore") + " : " + winner.name + " — " + winner.weightedScore.toFixed(2) + " / 5"));

  const cards = element("div", "result-card-grid");
  data.providers.forEach(provider => {
    const card = element("article", "result-provider-card");
    card.appendChild(element("h3", "", provider.name));
    card.appendChild(element("p", "", formatPrice(provider.price, data.currency) + " · " + currentPeriodLabel(data.periodKey)));
    card.appendChild(element("strong", "", provider.weightedScore.toFixed(2) + " / 5"));
    card.appendChild(element("p", "", provider.notes || text("noNotes")));
    cards.appendChild(card);
  });
  results.appendChild(cards);

  const wrap = element("div", "result-table-wrap");
  const table = element("table", "result-table");
  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  [text("tableCriterion"), ...data.providers.map(provider => provider.name)].forEach(label => {
    headRow.appendChild(element("th", "", label));
  });
  thead.appendChild(headRow);
  table.appendChild(thead);
  const body = document.createElement("tbody");
  const rows = [
    [text("tableQuality"), provider => provider.quality.toFixed(1) + " / 5"],
    [text("tableCoverage"), provider => provider.coverage.toFixed(1) + " / 5"],
    [text("tableCost"), provider => formatPrice(provider.price, data.currency) + " · " + provider.costScore.toFixed(2) + " / 5"],
    [text("tableSecurity"), provider => provider.security.toFixed(1) + " / 5"],
    [text("tableTotal"), provider => provider.weightedScore.toFixed(2) + " / 5"]
  ];
  rows.forEach(([label, valueFor]) => {
    const row = document.createElement("tr");
    row.appendChild(element("th", "", label));
    data.providers.forEach(provider => row.appendChild(element("td", label === text("tableTotal") ? "result-score" : "", valueFor(provider))));
    body.appendChild(row);
  });
  table.appendChild(body);
  wrap.appendChild(table);
  results.appendChild(wrap);

  const sourceTitle = element("h3", "", currentLanguage === "fr" ? "Sources et traçabilité" : "Sources and traceability");
  results.appendChild(sourceTitle);
  data.providers.forEach(provider => {
    const line = element("p", "result-source-note",
      provider.name + " — " + (provider.checkedAt ? text("checkedDate") + provider.checkedAt : text("sourceMissing")));
    results.appendChild(line);
    if (provider.source) {
      const link = element("a", "result-source", text("sourceProvided"));
      link.href = provider.source;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      results.appendChild(link);
    } else {
      results.appendChild(element("span", "result-source-note", text("sourceMissing")));
    }
  });

  results.appendChild(element("p", "result-method", text("scoreMethod")));
  const weightNames = ["quality", "coverage", "cost", "security"];
  const weightSummary = data.weights.map((weight, index) =>
    text(weightNames[index]) + " " + weight.toFixed(0) + "%"
  ).join(" · ");
  results.appendChild(element("p", "result-method",
    (currentLanguage === "fr" ? "Pondérations appliquées : " : "Applied weights: ") + weightSummary));
  const summaryLines = [
    currentLanguage === "fr" ? "Bonjour HKïng ProNet," : "Hello HKïng ProNet,",
    "",
    currentLanguage === "fr" ? "Je souhaite faire examiner cette comparaison :" : "I would like this comparison to be reviewed:",
    currentServiceLabel(data.serviceKey) + " — " + data.scope,
    (currentLanguage === "fr" ? "Devise : " : "Currency: ") + data.currency,
    (currentLanguage === "fr" ? "Période : " : "Period: ") + currentPeriodLabel(data.periodKey),
    "",
    ...data.providers.map((provider, index) => [
      (index + 1) + ". " + provider.name,
      (currentLanguage === "fr" ? "Prix : " : "Price: ") + formatPrice(provider.price, data.currency),
      (currentLanguage === "fr" ? "Qualité / Couverture / Sécurité : " : "Quality / Coverage / Security: ") + provider.quality + " / " + provider.coverage + " / " + provider.security,
      (currentLanguage === "fr" ? "Coût calculé : " : "Calculated cost score: ") + provider.costScore.toFixed(2) + " / 5",
      (currentLanguage === "fr" ? "Score pondéré : " : "Weighted score: ") + provider.weightedScore.toFixed(2) + " / 5",
      provider.source ? (currentLanguage === "fr" ? "Source : " : "Source: ") + provider.source : (currentLanguage === "fr" ? "Source non fournie" : "No source provided"),
      provider.checkedAt ? (currentLanguage === "fr" ? "Date déclarée : " : "Declared date: ") + provider.checkedAt : "",
      provider.notes ? (currentLanguage === "fr" ? "Notes : " : "Notes: ") + provider.notes : ""
    ].filter(Boolean).join("\n")),
    "",
    currentLanguage === "fr" ? "Les informations et notes ci-dessus sont saisies par moi et restent à vérifier." : "The information and ratings above were entered by me and remain subject to verification."
  ];
  const whatsapp = element("a", "btn btn-primary result-wa", text("whatsappButton"));
  whatsapp.href = "https://wa.me/243839111911?text=" + encodeURIComponent(summaryLines.join("\n"));
  whatsapp.target = "_blank";
  whatsapp.rel = "noopener noreferrer";
  results.appendChild(whatsapp);
  results.appendChild(element("p", "compare-footer-note", text("footerWarning")));
  results.hidden = false;
}

weightIds.forEach(id => {
  document.getElementById(id).addEventListener("input", updateWeightOutputs);
});

languageSelect.addEventListener("change", () => applyLanguage(languageSelect.value));

form.addEventListener("submit", event => {
  event.preventDefault();
  status.textContent = "";
  try {
    lastComparison = collectComparison();
    renderResults(lastComparison);
    results.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  } catch (error) {
    status.textContent = error instanceof Error ? error.message : text("errProvider");
  }
});

form.addEventListener("reset", () => {
  lastComparison = null;
  status.textContent = "";
  results.hidden = true;
  results.replaceChildren();
  window.setTimeout(updateWeightOutputs, 0);
});

document.getElementById("compareYear").textContent = String(new Date().getFullYear());
applyLanguage(getInitialLanguage());
