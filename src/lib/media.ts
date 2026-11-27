import type { StaticImageData } from "next/image";

import schoolStudentsCampus from "../../public/media/school-students-campus.webp";
import schoolClassroom from "../../public/media/school-classroom.webp";
import schoolPool from "../../public/media/school-pool.webp";
import schoolMural from "../../public/media/school-mural.webp";
import schoolBus from "../../public/media/school-bus.webp";
import schoolFountainStudents from "../../public/media/school-fountain-students.webp";
import schoolCampusWalk from "../../public/media/school-campus-walk.webp";
import schoolCrest from "../../public/media/school-crest.png";

export interface CampusPhoto {
  id: string;
  src: StaticImageData;
  alt: string;
  caption: string;
  objectPosition: string;
}

export const BRAND_CREST = schoolCrest;

export const CAMPUS_MEDIA = {
  studentsCampus: {
    id: "students-campus",
    src: schoolStudentsCampus,
    alt: "Messiah Montessori students gathered in uniform at the school courtyard",
    caption: "Students in uniform at the Manso-Antoakrom campus",
    objectPosition: "50% 56%",
  },
  classroom: {
    id: "classroom",
    src: schoolClassroom,
    alt: "Early childhood students working with a Montessori guide inside the classroom",
    caption: "Prepared classrooms designed for guided discovery",
    objectPosition: "50% 70%",
  },
  pool: {
    id: "pool",
    src: schoolPool,
    alt: "Blue-tiled school swimming pool and timber deck beside the Montessori block",
    caption: "On-campus swimming pool for weekly fitness and water safety",
    objectPosition: "50% 45%",
  },
  mural: {
    id: "mural",
    src: schoolMural,
    alt: "Two Messiah Montessori students shaking hands beside the reading mural",
    caption: "Building mutual respect, fellowship, and academic curiosity",
    objectPosition: "50% 25%",
  },
  bus: {
    id: "bus",
    src: schoolBus,
    alt: "Messiah Montessori School bus providing student transport across the community",
    caption: "Dedicated school bus fleet serving Manso-Antoakrom and nearby towns",
    objectPosition: "50% 50%",
  },
  fountainStudents: {
    id: "fountain-students",
    src: schoolFountainStudents,
    alt: "Primary and Junior High students standing by the landscaped courtyard fountain",
    caption: "Calm outdoor grounds framed around the central fountain",
    objectPosition: "50% 34%",
  },
  campusWalk: {
    id: "campus-walk",
    src: schoolCampusWalk,
    alt: "Students walking with backpacks past the courtyard and staff",
    caption: "Daily campus life guided by attentive educators",
    objectPosition: "50% 28%",
  },
} satisfies Record<string, CampusPhoto>;

export const GALLERY_PHOTOS: CampusPhoto[] = [
  CAMPUS_MEDIA.studentsCampus,
  CAMPUS_MEDIA.fountainStudents,
  CAMPUS_MEDIA.classroom,
  CAMPUS_MEDIA.mural,
  CAMPUS_MEDIA.pool,
  CAMPUS_MEDIA.bus,
];
