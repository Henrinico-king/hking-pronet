"use strict";

const copy = {
  fr: {
    skip:"Passer au contenu principal",compareLink:"Comparateur",languageLabel:"Choisir une langue",
    eyebrow:"RÉPERTOIRE DOCUMENTÉ",heroTitle:"Des fournisseurs documentés. Des décisions mieux éclairées.",
    heroIntro:"Explorez des offres d’hébergement web et d’enregistrement de domaines à partir d’informations publiées par les fournisseurs eux-mêmes.",
    noticeTitle:"Une base transparente, pas un classement publicitaire",
    noticeText:"Les données sont un instantané vérifié le 7 décembre 2026. Les tarifs, promotions, taxes et moyens de paiement peuvent varier. HKïng ProNet ne prétend pas avoir testé chaque paiement depuis la RDC, ne vend pas ces offres et ne revendique aucun partenariat avec ces fournisseurs.",
    verifiedLabel:"Dernière vérification documentaire :",catalogueTag:"EXPLORER LES OFFRES",catalogueTitle:"Le détail avant le choix.",
    catalogueIntro:"Consultez le prix initial, le renouvellement, les caractéristiques et les moyens de paiement annoncés. Ouvrez ensuite la source officielle pour confirmer votre situation.",
    filterAll:"Toutes les offres",filterHosting:"Hébergement web",filterDomains:"Noms de domaine",
    searchLabel:"Rechercher un fournisseur ou une caractéristique",searchPlaceholder:"Ex. : Hostinger, renouvellement, DNSSEC",
    loading:"Chargement des fiches documentées…",resultsCount:"{count} fiche(s) affichée(s).",
    hosting:"Hébergement web",domain:"Noms de domaine",price:"Prix affiché",upfront:"Montant initial / paiement",renewal:"Renouvellement",billing:"Cycle et conditions de facturation",features:"Caractéristiques publiées",payment:"Moyens de paiement annoncés",regional:"Situation et vérification pour la RDC",note:"À vérifier avant commande",officialSources:"Sources officielles",
    openComparator:"Ouvrir le comparateur →",methodTitle:"Comment lire ces fiches ?",
    methodOne:"Le prix promotionnel n’est pas le coût total : regardez la somme payée d’avance et le renouvellement.",
    methodTwo:"Un moyen de paiement accepté à l’international ne garantit pas qu’une carte émise en RDC sera autorisée.",
    methodThree:"La mention « domaine offert » dépend souvent de l’extension choisie et ne signifie pas que le renouvellement est gratuit.",
    methodFour:"Aucun score, avis ou classement n’est inventé. Comparez les offres selon votre besoin réel.",
    footerHome:"Accueil",footerCatalogue:"Catalogue",footerCompare:"Comparateur",footerPrivacy:"Confidentialité",footerTerms:"Conditions",rights:"Tous droits réservés.",
    empty:"Aucune fiche ne correspond à votre recherche.",loadError:"Les fiches ne peuvent pas être chargées pour le moment. Ouvrez les sources officielles ou réessayez plus tard."
  },
  en: {
    skip:"Skip to main content",compareLink:"Compare",languageLabel:"Choose a language",
    eyebrow:"DOCUMENTED DIRECTORY",heroTitle:"Documented providers. Better-informed decisions.",
    heroIntro:"Explore web hosting and domain registration offers using information published by the providers themselves.",
    noticeTitle:"A transparent directory, not a sponsored ranking",
    noticeText:"This is a snapshot checked on 7 December 2026. Prices, promotions, taxes and payment methods may change. HKïng ProNet has not claimed to test every payment from the DRC, does not sell these offers and does not claim any partnership with these providers.",
    verifiedLabel:"Last documentary check:",catalogueTag:"EXPLORE OFFERS",catalogueTitle:"Details before decisions.",
    catalogueIntro:"Review the introductory price, renewal, features and stated payment methods. Then open the official source to confirm your own situation.",
    filterAll:"All offers",filterHosting:"Web hosting",filterDomains:"Domain names",
    searchLabel:"Search provider or feature",searchPlaceholder:"E.g. Hostinger, renewal, DNSSEC",
    loading:"Loading documented listings…",resultsCount:"{count} listing(s) shown.",
    hosting:"Web hosting",domain:"Domain names",price:"Displayed price",upfront:"Initial amount / payment",renewal:"Renewal",billing:"Billing term and conditions",features:"Published features",payment:"Stated payment methods",regional:"DRC availability and payment check",note:"Check before ordering",officialSources:"Official sources",
    openComparator:"Open the comparison tool →",methodTitle:"How should you read these listings?",
    methodOne:"A promotional monthly rate is not the total cost: check the upfront payment and the renewal price.",
    methodTwo:"An internationally accepted payment method does not guarantee that a DRC-issued card will be approved.",
    methodThree:"An included domain often depends on the selected extension and does not mean renewal is free.",
    methodFour:"No scores, reviews or rankings are invented. Compare offers against your actual requirements.",
    footerHome:"Home",footerCatalogue:"Directory",footerCompare:"Compare",footerPrivacy:"Privacy",footerTerms:"Terms",rights:"All rights reserved.",
    empty:"No listing matches your search.",loadError:"Listings cannot be loaded right now. Open the official sources or try again later."
  }
};

const languageSelect = document.getElementById("catalogueLanguage");
const grid = document.getElementById("catalogueGrid");
const status = document.getElementById("catalogueStatus");
const searchInput = document.getElementById("catalogueSearch");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
let currentLanguage = "fr";
let currentFilter = "all";
let catalogueEntries = [];

function t(key) {
  return copy[currentLanguage][key] || key;
}

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem("hking-pronet-language");
    if (saved === "fr" || saved === "en") return saved;
  } catch (error) {
    // Continue with browser language preferences.
  }
  const preferences = [...(navigator.languages || []), navigator.language || "fr"];
  for (const preference of preferences) {
    const value = String(preference).toLowerCase();
    if (value.startsWith("en")) return "en";
    if (value.startsWith("fr")) return "fr";
  }
  return "fr";
}

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined && value !== null) node.textContent = String(value);
  return node;
}

function applyLanguage(language) {
  currentLanguage = language === "en" ? "en" : "fr";
  document.documentElement.lang = currentLanguage;
  languageSelect.value = currentLanguage;
  languageSelect.setAttribute("aria-label", t("languageLabel"));
  document.querySelectorAll("[data-i18n]").forEach(node => {
    const key = node.getAttribute("data-i18n");
    if (copy[currentLanguage][key] !== undefined) node.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(node => {
    const key = node.getAttribute("data-i18n-placeholder");
    if (copy[currentLanguage][key] !== undefined) node.placeholder = t(key);
  });
  const dateNode = document.getElementById("verifiedAt");
  if (dateNode) dateNode.textContent = currentLanguage === "fr" ? "7 décembre 2026" : "7 December 2026";
  try {
    localStorage.setItem("hking-pronet-language", currentLanguage);
  } catch (error) {
    // Language remains active for this page session.
  }
  renderCards();
}

function appendField(card, labelKey, value) {
  const section = element("section", "catalogue-field");
  section.appendChild(element("h4", "", t(labelKey)));
  if (Array.isArray(value)) {
    const list = element("ul", "catalogue-feature-list");
    value.forEach(item => list.appendChild(element("li", "", item)));
    section.appendChild(list);
  } else {
    section.appendChild(element("p", "", value));
  }
  card.appendChild(section);
}

function createCard(entry) {
  const card = element("article", "catalogue-card");
  card.setAttribute("data-entry-id", entry.id);

  const head = element("div", "catalogue-card-head");
  const titleBox = element("div", "");
  titleBox.appendChild(element("p", "catalogue-provider", entry.provider));
  titleBox.appendChild(element("h3", "", entry.title[currentLanguage]));
  head.appendChild(titleBox);
  head.appendChild(element("span", "catalogue-type", t(entry.category)));
  card.appendChild(head);

  const priceBlock = element("div", "catalogue-price-block");
  priceBlock.appendChild(element("p", "catalogue-price", entry.price[currentLanguage]));
  priceBlock.appendChild(element("p", "catalogue-price-detail", entry.upfront[currentLanguage]));
  priceBlock.appendChild(element("p", "catalogue-renewal", t("renewal") + " : " + entry.renewal[currentLanguage]));
  card.appendChild(priceBlock);

  appendField(card, "billing", entry.billing[currentLanguage]);
  appendField(card, "features", entry.features[currentLanguage]);
  appendField(card, "payment", entry.payment[currentLanguage]);
  appendField(card, "regional", entry.regional[currentLanguage]);

  card.appendChild(element("p", "catalogue-warning", t("note") + " : " + entry.note[currentLanguage]));

  const sources = element("div", "catalogue-sources");
  sources.appendChild(element("h4", "sr-only", t("officialSources")));
  entry.sources.forEach(source => {
    const link = element("a", "catalogue-source-link", source.label[currentLanguage]);
    link.href = source.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", source.label[currentLanguage] + " — " + entry.provider);
    sources.appendChild(link);
  });
  card.appendChild(sources);
  return card;
}

function renderCards() {
  if (!grid) return;
  grid.replaceChildren();
  const query = searchInput.value.trim().toLocaleLowerCase(currentLanguage);
  const matches = catalogueEntries.filter(entry => {
    const categoryMatch = currentFilter === "all" || entry.category === currentFilter;
    const searchable = [
      entry.provider, entry.plan, entry.title[currentLanguage], entry.price[currentLanguage],
      entry.upfront[currentLanguage], entry.renewal[currentLanguage], entry.payment[currentLanguage],
      entry.regional[currentLanguage], entry.note[currentLanguage], ...entry.features[currentLanguage]
    ].join(" ").toLocaleLowerCase(currentLanguage);
    return categoryMatch && (!query || searchable.includes(query));
  });

  if (matches.length === 0) {
    grid.appendChild(element("p", "catalogue-empty", t("empty")));
  } else {
    matches.forEach(entry => grid.appendChild(createCard(entry)));
  }
  status.textContent = t("resultsCount").replace("{count}", String(matches.length));
}

function setFilter(filter) {
  currentFilter = ["all", "hosting", "domain"].includes(filter) ? filter : "all";
  filterButtons.forEach(button => {
    const active = button.dataset.filter === currentFilter;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderCards();
}

async function loadCatalogue() {
  try {
    const response = await fetch("assets/data/provider-catalogue.json");
    if (!response.ok) throw new Error("Catalogue request failed: " + response.status);
    const data = await response.json();
    if (!data || !Array.isArray(data.entries)) throw new Error("Invalid catalogue structure");
    catalogueEntries = data.entries;
    const dateNode = document.getElementById("verifiedAt");
    if (dateNode) {
      dateNode.dateTime = data.verifiedAt;
      dateNode.textContent = currentLanguage === "fr" ? "7 décembre 2026" : "7 December 2026";
    }
    renderCards();
  } catch (error) {
    grid.replaceChildren(element("p", "catalogue-empty", t("loadError")));
    status.textContent = t("loadError");
  }
}

languageSelect.addEventListener("change", () => applyLanguage(languageSelect.value));
filterButtons.forEach(button => button.addEventListener("click", () => setFilter(button.dataset.filter)));
searchInput.addEventListener("input", renderCards);
document.getElementById("catalogueYear").textContent = String(new Date().getFullYear());

currentLanguage = getInitialLanguage();
applyLanguage(currentLanguage);
loadCatalogue();
