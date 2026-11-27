export interface NewsArticle {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  content: string;
  image?: string;
}

export const newsArticles: NewsArticle[] = [
  {
    slug: "admissions-open-2027",
    title: "Admissions Now Open for the Upcoming Academic Year",
    date: "August 20, 2026",
    category: "Admissions",
    excerpt:
      "We are currently accepting applications for all levels: Creche, Nursery, Primary, and JHS for both Day and Boarding students.",
    content:
      "Messiah Montessori School is pleased to announce that admissions are open for the upcoming academic year. We are welcoming applications across every academic level, from our nurturing Creche and Nursery programs to our Primary and Junior High School (JHS) departments.\n\nAt Messiah Montessori, we focus on guiding learners to discover their God-given talents and fulfill their purpose. Our campus in Manso-Antoakrom is equipped to provide a holistic education, including a stocked library, a modern computer lab, and an on-campus swimming pool.\n\nWhether you are considering our Day or Boarding options, we encourage you to schedule a tour and observe our experienced guides and prepared environments in action. Bus services are also available to support safe daily transportation for students.\n\nContact our administration office today to pick up an application form or to schedule your campus visit.",
    image: "/media/school-students-campus.webp",
  },
  {
    slug: "new-swimming-lessons",
    title: "Introducing Specialized Swimming Lessons for All Students",
    date: "August 10, 2026",
    category: "Facilities & Programs",
    excerpt:
      "Physical fitness and water safety are essential. We are thrilled to launch our new swimming program in our campus pool.",
    content:
      "We are proud to introduce specialized swimming lessons as part of our campus enrichment programming. At Messiah Montessori School, we nurture the whole child across mind, body, and spirit.\n\nSwimming builds both physical stamina and essential water safety skills. Under the supervision of certified and experienced instructors, students from Primary to JHS participate in weekly scheduled sessions at our school pool.\n\nSafety remains our highest priority. The pool deck is carefully supervised, and instruction meets each learner at their level, from gaining initial water confidence to refining swimming strokes.",
    image: "/media/school-pool.webp",
  },
  {
    slug: "importance-of-abacus",
    title: "Why We Teach Abacus: Enhancing Mental Mathematics",
    date: "July 25, 2026",
    category: "Academics",
    excerpt:
      "Our specialized Abacus lessons are designed to strengthen mental calculation speed, focus, and cognitive confidence.",
    content:
      "At Messiah Montessori School, we continually strengthen how young learners build mathematical fluency. One of our signature programs is hands-on Abacus training.\n\nWorking with the abacus helps children visualize numbers, turning abstract arithmetic into clear, tactile patterns. Over time, students learn to picture the bead movements mentally, calculating with speed and accuracy without relying on a calculator.\n\nBeyond arithmetic, abacus practice sharpens concentration, strengthens working memory, and builds calm problem-solving confidence across every classroom subject.",
    image: "/media/school-classroom.webp",
  },
];

export function getArticleBySlug(slug: string): NewsArticle | undefined {
  return newsArticles.find((article) => article.slug === slug);
}
