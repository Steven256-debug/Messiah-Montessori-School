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
    excerpt: "We are currently accepting applications for all levels: Creche, Nursery, Primary, and JHS for both Day and Boarding students.",
    content: "Messiah Montessori School is excited to announce that admissions are officially open for the upcoming academic year! We are welcoming applications for all our academic levels, from our nurturing Creche and Nursery programs to our robust Primary and Junior High School (JHS) departments.\n\nAt Messiah Montessori, we believe in empowering learners to discover their God-given talents and fulfill their purpose. Our campus in Manso-Antoakrom is fully equipped to provide a holistic education, offering state-of-the-art facilities including a well-stocked library, a modern computer lab, and a swimming pool.\n\nWhether you are considering our Day or Boarding options, we encourage you to schedule a tour and see our highly qualified teachers and prepared environments in action. Bus services are also available to ensure safe transportation for your children.\n\nContact our administration office today to pick up an application form or to schedule your campus visit.",
    image: "/gallery/school_group_4.jpg"
  },
  {
    slug: "new-swimming-lessons",
    title: "Introducing Specialized Swimming Lessons for All Students",
    date: "August 10, 2026",
    category: "Facilities & Programs",
    excerpt: "Physical fitness and water safety are essential. We are thrilled to launch our new swimming program in our campus pool.",
    content: "We are proud to announce the addition of specialized swimming lessons to our extracurricular programming! At Messiah Montessori School, we focus on the holistic development of the child—mind, body, and spirit.\n\nSwimming is not only a fantastic form of physical exercise but also a critical life skill. Under the supervision of certified and experienced swimming instructors, students from Primary to JHS will now have weekly scheduled sessions in our school pool.\n\nSafety is our utmost priority. Our pool area is constantly monitored, and lessons are tailored to accommodate all skill levels, from beginners gaining water confidence to advanced swimmers perfecting their strokes. We believe this new program will significantly enhance our students' physical fitness, coordination, and overall well-being.",
    image: "/gallery/school_pool_edited.jpg"
  },
  {
    slug: "importance-of-abacus",
    title: "Why We Teach Abacus: Enhancing Mental Mathematics",
    date: "July 25, 2026",
    category: "Academics",
    excerpt: "Our specialized Abacus lessons are designed to boost mental calculation speed, focus, and cognitive development in our younger learners.",
    content: "At Messiah Montessori School, we are constantly looking for innovative ways to build a strong academic foundation for our students. One of our most successful specialized programs is our Abacus training.\n\nLearning to use the abacus helps children visualize numbers, translating abstract mathematical concepts into tangible, physical movements. Over time, students learn to visualize the abacus in their minds, allowing them to perform complex calculations with remarkable speed and accuracy without a calculator.\n\nBeyond mathematics, abacus training has been proven to enhance concentration, improve memory retention, and boost overall brain development by stimulating both the left and right hemispheres. We are thrilled to see our students excel in their mental math abilities and tackle problem-solving with renewed confidence.",
    image: "/gallery/school_classroom_3.jpg"
  }
];

export function getArticleBySlug(slug: string): NewsArticle | undefined {
  return newsArticles.find(article => article.slug === slug);
}
