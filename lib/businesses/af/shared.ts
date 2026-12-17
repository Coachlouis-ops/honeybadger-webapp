import type { BizSlide } from "@/lib/business-model";

export const afNext: BizSlide = {
  title: "Wat volgende gebeur",
  cards: [
    { title: "Bevestiging-e-pos", text: "Ons het dit" },
    { title: "Binne 2 werksdae", text: "Honey Badger kontak jou" },
    { title: "’n Oproep of ’n afspraak", text: "Ons praat dit deur" },
  ],
  more: "Nadat jy jou besonderhede gelos het, kry jy ’n bevestiging-e-pos. Honey Badger kontak jou binne 2 werksdae vir ’n oproep of ’n afspraak.",
};

export const afMonthlyBill: BizSlide = {
  title: "Maandelikse koste",
  cards: [
    { title: "Geen vaste rekening nie", text: "Niks word vooruit vasgemaak nie" },
    { title: "Ons praat", text: "Honey Badger se deel en jou lopende koste" },
    { title: "Ons stem saam", text: "Dit hang af van hoe hard jy dit bestuur" },
  ],
  more: "Daar is geen vaste maandelikse rekening nie. Wat Honey Badger hou, en wat dit jou kos om die besigheid te bestuur, word in ’n gesprek ooreengekom.",
};
