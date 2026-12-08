import type { State, ListsData, CardIdentity } from "./types";
import dummyState from "./dummydata";
import { defaultContact } from "./contact";

export let data: State = $state({
  details: {
    name: null,
    about: null,
    email: null,
    phone: null,
    location: null,
    website: null,
    role: null,
  },
  contact: defaultContact(),

  workExp: [{}],
  education: [{}],
  projects: [{}],
  skills: [{}],
});

export let ui = $state({
  mode: "split",
  viewScale: 70,
  mobileActualSize: false,
});

export const cardId = (card: CardIdentity, index: number) => card.id ?? String(index);
let cardCounter = 0;
export const addCard = (type: ListsData) => {
  data[type].push({ id: `${Date.now().toString(36)}-${cardCounter++}` });
};

export const deleteCard = (type: ListsData, index: number) => {
  // Pin legacy position-based IDs before indices can change.
  data[type].forEach((card, i) => { card.id ??= String(i); });
  data[type].splice(index, 1);
};

export const demoState = {
  fill: () => {
    Object.assign(data.details, dummyState.details);

    data.workExp.length = 0;
    data.workExp.push(...dummyState.workExp);

    data.education.length = 0;
    data.education.push(...dummyState.education);

    data.projects.length = 0;
    data.projects.push(...dummyState.projects);

    data.skills.length = 0;
    data.skills.push(...dummyState.skills);
  },

  empty: () => {
    data.details = {};
    data.contact = defaultContact();
    data.workExp = [];
    data.education = [];
    data.projects = [];
    data.skills = [];
  },
};
