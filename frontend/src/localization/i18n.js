import i18n from "i18next";

import {
  initReactI18next
} from "react-i18next";


// English Imports

import enNavbar from "./en/navbar.json";
import enHero from "./en/hero.json";
import enGallery from "./en/gallery.json";
import enJourneys from "./en/journeys.json";
import enAbout from "./en/about.json";
import enVision from "./en/vision.json";
import enCta from "./en/cta.json";
import enPackages from "./en/packages.json";
import enSocial from "./en/social.json";
import enFooter from "./en/footer.json";
import enBrand from "./en/brand.json";
import enBooking from "./en/booking.json";

// Bengali Imports

import bnNavbar from "./bn/navbar.json";
import bnHero from "./bn/hero.json";
import bnGallery from "./bn/gallery.json";
import bnJourneys from "./bn/journeys.json";
import bnAbout from "./bn/about.json";
import bnVision from "./bn/vision.json";
import bnCta from "./bn/cta.json";
import bnPackages from "./bn/packages.json";
import bnSocial from "./bn/social.json";
import bnFooter from "./bn/footer.json";
import bnBrand from "./bn/brand.json";
import bnBooking from "./bn/booking.json";

i18n

.use(initReactI18next)

.init({


resources: {


en: {

translation: {


navbar: enNavbar,

hero: enHero,

gallery: enGallery,

journeys: enJourneys,

about: enAbout,

vision: enVision,

cta: enCta,

packages: enPackages,

social: enSocial,

footer: enFooter,

brand: enBrand,

booking: enBooking,

}

},




bn: {

translation: {


navbar: bnNavbar,

hero: bnHero,

gallery: bnGallery,

journeys: bnJourneys,

about: bnAbout,

vision: bnVision,

cta: bnCta,

packages: bnPackages,

social: bnSocial,

footer: bnFooter,

brand: bnBrand,

booking: bnBooking,

}

}


},



lng:"en",



fallbackLng:"en",



interpolation: {

escapeValue:false

}


});



export default i18n;