export const betterLifeScenes = [
  {
    id: "fillingUp",
    src: "/better-life/01-filling-up.jpg",
    width: 1080,
    height: 1350,
  },
  {
    id: "christmas",
    src: "/better-life/02-christmas.jpg",
    width: 1080,
    height: 1350,
  },
  {
    id: "newMotorbike",
    src: "/better-life/03-new-motorbike.jpg",
    width: 1080,
    height: 1350,
  },
  {
    id: "schoolSupplies",
    src: "/better-life/04-school-supplies.jpg",
    width: 1080,
    height: 1350,
  },
  {
    id: "beachFamily",
    src: "/better-life/05-beach-family.jpg",
    width: 1080,
    height: 1350,
  },
  {
    id: "campingFamily",
    src: "/better-life/06-camping-family.jpg",
    width: 1080,
    height: 1350,
  },
  {
    id: "familyDining",
    src: "/better-life/07-family-dining.jpg",
    width: 1080,
    height: 1350,
  },
  {
    id: "beachCrowd",
    src: "/better-life/08-beach-crowd.jpg",
    width: 1080,
    height: 1350,
  },
  {
    id: "lagoonChildren",
    src: "/better-life/09-lagoon-children.jpg",
    width: 1080,
    height: 1350,
  },
  {
    id: "caravanParkBraai",
    src: "/better-life/10-caravan-park-braai.jpg",
    width: 1080,
    height: 1350,
  },
] as const;

export type BetterLifeSceneId = (typeof betterLifeScenes)[number]["id"];
