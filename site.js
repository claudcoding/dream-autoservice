"use strict";

const settings = window.dreamSettings;
const seasons = new Set(["winter", "spring", "summer", "autumn"]);
const seasonName = seasons.has(settings.season) ? settings.season : "winter";
const find = (id) => document.getElementById(id);
const number = new Intl.NumberFormat("ru-RU");
document.documentElement.dataset.season = seasonName;
const heroImage = document.querySelector("[data-season-hero]");
if (heroImage && settings.photo) {
  heroImage.addEventListener("error", () => { heroImage.src = "dream-facade-original.png"; }, { once: true });
  heroImage.src = settings.photo;
}
const reviewList = find("review-list");
const dateFormat = new Intl.DateTimeFormat("ru-RU", { dateStyle: "long", timeZone: "UTC" });
const featuredReviews = settings.reviews.filter(({ stars }) => stars === 5);
const reviews = reviewList?.dataset.limit
  ? featuredReviews.slice(0, Number(reviewList.dataset.limit))
  : [...featuredReviews, ...settings.additionalReviews.filter(({ stars }) => stars === 5)]
    .sort((left, right) => right.date.localeCompare(left.date));
for (const review of reviewList ? reviews : []) {
  const card = document.createElement("article");
  const title = document.createElement("h3");
  title.textContent = review.author;
  const rating = document.createElement("span");
  rating.className = "review-stars";
  rating.textContent = "★".repeat(review.stars);
  rating.setAttribute("aria-label", review.stars + " из 5");
  const date = document.createElement("time");
  date.dateTime = review.date;
  date.textContent = dateFormat.format(new Date(review.date));
  const quote = document.createElement("blockquote");
  quote.textContent = review.quote;
  card.append(rating);
  if (review.author) card.append(title);
  card.append(date, quote);
  reviewList.append(card);
}
if (find("cars") && Number.isSafeInteger(settings.carsServiced) && settings.carsServiced >= 0) {
  find("cars").textContent = "Свыше " + number.format(settings.carsServiced);
  find("count-note").hidden = true;
}

const phones = settings.phones.map((label) => ({
  label,
  dial: label.replace(/[^+\d]/g, ""),
})).filter(({ dial }) => /^\+\d{10,15}$/.test(dial));
if (phones.length && find("phones")) {
  find("phones").replaceChildren(...phones.map(({ label, dial }) => {
    const link = document.createElement("a");
    link.href = "tel:" + dial;
    link.textContent = label;
    return link;
  }));
  find("call").href = "tel:" + phones[0].dial;
}








