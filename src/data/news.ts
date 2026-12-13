/**
 * News (direction 4.11, copy deck 14): the four real posts from greenlinebond.com/events-and-update/
 * (docs/live-audit/pages/events-and-update.json), newest first, with their live dates and URLs.
 * Titles are the copy deck's retitles. Images are each post's own featured image from the live
 * site (the launch post uses one of its six event photographs), cropped 4:3 into public/media/news/.
 *
 * Copy deck caution: the post bodies still carry unconfirmed claims ("non-toxic", "free from
 * harmful chemicals", "tested rigorously") and all four are dated August 2024. The posts need that
 * edit, and one new post, before launch.
 */
export type NewsPost = {
  /** ISO date for <time dateTime>. */
  date: string;
  /** As shown in the mono date line. */
  dateLabel: string;
  title: string;
  href: string;
  image: string;
};

export const newsPosts: readonly NewsPost[] = [
  {
    date: "2024-08-19",
    dateLabel: "19 Aug 2024",
    title: "Five things to check before you choose an adhesive",
    href: "https://greenlinebond.com/5-crucial-considerations-for-selecting-the-perfect-adhesive/",
    image: "/media/news/five-things.jpg",
  },
  {
    date: "2024-08-12",
    dateLabel: "12 Aug 2024",
    title: "Inside Greenline Bond’s waterproof adhesives",
    href: "https://greenlinebond.com/breaking-barriers-greenline-bonds-pioneering-waterproof-adhesive-innovations/",
    image: "/media/news/waterproof.jpg",
  },
  {
    date: "2024-08-05",
    dateLabel: "5 Aug 2024",
    title: "Six questions to ask of any adhesive",
    href: "https://greenlinebond.com/6-crucial-factors-for-selecting-the-perfect-adhesive/",
    image: "/media/news/six-questions.jpg",
  },
  {
    date: "2024-08-04",
    dateLabel: "4 Aug 2024",
    title: "The Greenline Bond launch, in photographs",
    href: "https://greenlinebond.com/greenline-bond-launching-event/",
    image: "/media/news/launch.jpg",
  },
];

/** The live site's post index ("Events and Update"). */
export const allNotesHref = "https://greenlinebond.com/events-and-update/";
