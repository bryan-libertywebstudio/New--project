import logo from "@/assets/logo3_335.asset.json";
import estate from "@/assets/slider13.asset.json";
import grounds from "@/assets/slider16.asset.json";
import truck from "@/assets/slider10.asset.json";
import s9 from "@/assets/slider9.asset.json";
import s15 from "@/assets/slider15.asset.json";
import s17 from "@/assets/slider17.asset.json";
import waterfront from "@/assets/waterfront_estate_lawn.jpg.asset.json";

export const images = {
  logo: logo.url,
  waterfront: waterfront.url,
  estate: estate.url,
  grounds: grounds.url,
  truck: truck.url,
  lawnA: s9.url,
  lawnB: s15.url,
  lawnC: s17.url,
};

export const contact = {
  phone: "(774) 226-6085",
  phoneHref: "tel:+17742266085",
  email: "Alex@bayviewturf.com",
};

export const videoId = "2WV0mFfi-CY";

export const nav = [
  { to: "/approach", label: "Approach" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "Our Story" },
  { to: "/contact", label: "Contact" },
] as const;

export const services = [
  {
    name: "Turf Health Programs",
    lead: "Season-long, site-specific care.",
    body: "Our full programs combine nutrition, plant protection and cultural practice into one calibrated plan, reviewed through the season as conditions change.",
  },
  {
    name: "Fertilization",
    lead: "Nutrition matched to what the soil lacks.",
    body: "A six-step professional turfgrass program built on the same science-based fertility used by golf courses, sports fields and estates worldwide.",
  },
  {
    name: "Disease & Weed Control",
    lead: "Targeted, never blanket.",
    body: "Environmental pressure creates plant stress. We identify the specific pressure and apply measured controls only where they are needed.",
  },
  {
    name: "Aeration",
    lead: "Restoring air, water and root access.",
    body: "Core aeration relieves compaction and dense thatch, freeing roots for deeper growth and more efficient nutrient uptake.",
  },
  {
    name: "Installation & Seeding",
    lead: "The right cultivar for the site.",
    body: "When turf thins or the existing grass is poorly suited to the soil, we establish varieties selected for your exposure, use and soil profile.",
  },
  {
    name: "Lawn Renovation",
    lead: "A complete reset, done properly.",
    body: "For lawns in long-term decline, we rebuild from the soil up to return the property to a healthy, resilient state.",
  },
] as const;

export const testimonials = [
  { quote: "Alex is the best in the business. His knowledge is second to none. He is very detailed with his work — he did a complete 180 on our lawn.", name: "Justin Nardolillo" },
  { quote: "Professional and amazing work, with a very evident strong work ethic. I highly recommend.", name: "Cathy Sherman Mondor" },
  { quote: "My wife and I have been thrilled with the results. Our lawn has never looked so lush and healthy.", name: "Bob G." },
] as const;
