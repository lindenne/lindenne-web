import { FIRST_BELL_PHOTO, VERIPAGE_PHOTO } from "./photos";
import type { Product } from "./types";

/** The order here is the order on the page. */
export const PRODUCTS: readonly Product[] = [
  {
    id: "first-bell",
    name: "First Bell",
    summary: "The school day in one app",
    description:
      "The school day in one calm app. Timetables, attendance, assignments and exams for middle schools.",
    search: {
      title: "First Bell: School app for middle schools",
      description:
        "A school app for middle schools: timetables, attendance, assignments, online exams and grades in one place, in English and Indonesian.",
    },
    photo: FIRST_BELL_PHOTO,
    film: {
      name: "first-bell",
      description:
        "First Bell in use: a teacher marks attendance, a student takes an exam on a phone, and the teacher checks grades",
      phoneHeight: 1520,
    },
    facts: [
      {
        title: "Attendance in a few taps",
        description: "Everyone starts as present. Teachers mark only who is not.",
      },
      {
        title: "Exams that survive bad Wi-Fi",
        description: "Answers wait safely on the phone until the connection is back.",
      },
      {
        title: "Reports without names",
        description: "Students can report bullying without their name being stored.",
      },
    ],
    details: [
      {
        title: "Today, at a glance",
        description: "Students see the lesson on now, what is next and any open exam.",
      },
      {
        title: "Homework by photo or file",
        description: "Hand in written answers, photos or files, and ask under the lesson.",
      },
      {
        title: "Grades that stand out",
        description: "One tap shows who is below the passing mark. Export to a spreadsheet.",
      },
      {
        title: "Exams, watched live",
        description: "Teachers see who is working and who has left the exam screen.",
      },
      {
        title: "Set up for a whole school",
        description: "Import students in bulk, plan the week and move classes to a new year.",
      },
      {
        title: "Your school’s name on it",
        description: "Your own logo, in English and Indonesian, by day or in dark mode.",
      },
    ],
  },
  {
    id: "veripage",
    name: "VeriPage",
    summary: "Page approvals for Confluence",
    description:
      "Know which Confluence pages you can trust. Approvals, review dates and a list of pages going stale.",
    search: {
      title: "VeriPage: Page approvals for Confluence Cloud",
      description:
        "Page approvals for Confluence Cloud. Sign off a version, set a review date, find stale pages and export the full history for an audit.",
    },
    photo: VERIPAGE_PHOTO,
    film: {
      name: "veripage",
      description:
        "VeriPage in use: a list of approved pages, a list of stale pages, and one page’s approval history",
      phoneHeight: 1180,
    },
    facts: [
      {
        title: "Approval for one version",
        description: "Edit a page after sign-off and it asks to be approved again.",
      },
      {
        title: "Reviews that come due",
        description: "Every approval has an end date, so old pages don’t stay trusted.",
      },
      {
        title: "Forgotten pages, found",
        description: "See which pages nobody has touched in months.",
      },
    ],
    details: [
      {
        title: "Named approvers",
        description: "Choose who signs off each page, and stop anyone else from approving it.",
      },
      {
        title: "A full history",
        description: "Every request, approval and change is kept with its date and version.",
      },
      {
        title: "Reminders where you work",
        description: "The approver and owner get a comment on the page when a review is over.",
      },
      {
        title: "Your own review cycle",
        description: "Pick how long an approval lasts, for the whole space or one page.",
      },
      {
        title: "Ready for an audit",
        description: "Export the approvals or the full history as a spreadsheet.",
      },
      {
        title: "Stays with Atlassian",
        description: "It runs on Atlassian’s own servers. Your pages are not sent to ours.",
      },
    ],
  },
];

/** Only these are shown on the homepage. The rest live on the products page. */
export const FEATURED_PRODUCTS = PRODUCTS.slice(0, 2);

export function getProductPath(product: Product): string {
  return `/products/${product.id}`;
}

export const PRODUCTS_COPY = {
  menuTitle: "Products",
  metaTitle: "Products | Lindenne",
  metaDescription:
    "Everything Lindenne makes: First Bell for middle schools and VeriPage for Confluence Cloud.",
  title: "Everything we make",
  description: "Each product does one job, and does it with care.",
  comingSoon: "Coming soon",
  available: "Available now",
  see: "See",
  visit: "Visit",
  ask: "Ask about",
  allProducts: "All products",
  allProductsSummary: "Everything we make, on one page",
  detailsTitle: "Also inside",
  playFilm: "Play the film",
  pauseFilm: "Pause the film",
} as const;
