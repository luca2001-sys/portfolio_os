export interface ProjectMedia {
  type: 'image' | 'video';
  src: string;
}

export interface ProjectInfo {
  id: string;
  title: string;
  year: string;
  cover: string;
  bgColor: string;
}

export const PROJECTS_DATA: Record<string, ProjectMedia[]> = {

// === PROGETTO 1: BODY OF EVIDENCE ===
  "1": [
    { type: 'video', src: '/projects/p1/01.mp4' }, // Index 0
    { type: 'video', src: '/projects/p1/02.mp4' }, // Index 1
    { type: 'video', src: '/projects/p1/03.mp4' }, // Index 2
    { type: 'video', src: '/projects/p1/04.mp4' }, // Index 3
    { type: 'image', src: '/projects/p1/05.webp' }, // Index 4 (Skip)
    { type: 'video', src: '/projects/p1/06.mp4' }, // Index 5 (Skip)
    { type: 'video', src: '/projects/p1/07.mp4' }, // Index 6
    { type: 'video', src: '/projects/p1/08.mp4' }, // Index 7
    { type: 'image', src: '/projects/p1/09.webp' }, // Index 8 (Skip)
    { type: 'video', src: '/projects/p1/10.mp4' }, // Index 9
    { type: 'video', src: '/projects/p1/11.mp4' }, // Index 10
    { type: 'image', src: '/projects/p1/12.webp' }, // Index 11 (Skip)
    { type: 'video', src: '/projects/p1/13.mp4' }, // Index 12 (Skip)
    { type: 'video', src: '/projects/p1/14.mp4' }, // Index 13
    { type: 'video', src: '/projects/p1/15.mp4' }, // Index 14
    { type: 'image', src: '/projects/p1/16.webp' }, // Index 15 (Skip)
    { type: 'image', src: '/projects/p1/17.webp' }, // Index 16 (Skip)
    { type: 'image', src: '/projects/p1/18.webp' }, // Index 17
    { type: 'image', src: '/projects/p1/19.webp' }, // Index 18 (Skip)
    { type: 'image', src: '/projects/p1/20.webp' }, // Index 19 (Skip)
    { type: 'video', src: '/projects/p1/21.mp4' }, // Index 20 (Skip)
    { type: 'video', src: '/projects/p1/22.mp4' }, // Index 21 (Skip)
    { type: 'image', src: '/projects/p1/23.webp' }, // Index 22
  ],

// === PROGETTO 2: DIPARTIMENTO DI ARCHITETTURA ===
  "2": [
    { type: 'image', src: '/projects/p2/01.webp' }, // Index 0
    { type: 'image', src: '/projects/p2/02.webp' }, // Index 1
    { type: 'image', src: '/projects/p2/03.webp' }, // Index 2
    { type: 'image', src: '/projects/p2/04.webp' }, // Index 3
    { type: 'image', src: '/projects/p2/05.webp' }, // Index 4
    { type: 'image', src: '/projects/p2/06.webp' }, // Index 5
    { type: 'image', src: '/projects/p2/07.webp' }, // Index 6
    { type: 'image', src: '/projects/p2/08.webp' }, // Index 7
    { type: 'image', src: '/projects/p2/09.webp' }, // Index 8
    { type: 'image', src: '/projects/p2/10.webp' }, // Index 9
    { type: 'image', src: '/projects/p2/11.webp' }, // Index 10
    { type: 'image', src: '/projects/p2/12.webp' }, // Index 11
    { type: 'image', src: '/projects/p2/13.webp' }, // Index 12
    { type: 'image', src: '/projects/p2/14.webp' }, // Index 13
    { type: 'image', src: '/projects/p2/15.webp' }, // Index 14
  ],

  // === PROGETTO 3: IL SILENZIO NON ESISTE ===
  "3": [
    { type: 'image', src: '/projects/p3/01.webp' }, // Index 0
    { type: 'video', src: '/projects/p3/02.mp4' }, // Index 1
    { type: 'video', src: '/projects/p3/03.mp4' }, // Index 2
    { type: 'image', src: '/projects/p3/04.webp' }, // Index 3
    { type: 'image', src: '/projects/p3/05.webp' }, // Index 4
    { type: 'video', src: '/projects/p3/06.mp4' }, // Index 5
    { type: 'video', src: '/projects/p3/07.mp4' }, // Index 6
    { type: 'image', src: '/projects/p3/08.webp' }, // Index 7
    { type: 'video', src: '/projects/p3/09.mp4' }, // Index 8 (Solo Lightbox)
    { type: 'video', src: '/projects/p3/10.mp4' }, // Index 9 (Solo Lightbox)
    { type: 'image', src: '/projects/p3/11.webp' }, // Index 10
    { type: 'image', src: '/projects/p3/12.webp' }, // Index 11
    { type: 'image', src: '/projects/p3/13.webp' }, // Index 12
  ],

  // === PROGETTO 4: SAVE THE KEYS ===
  "4": [
    { type: 'image', src: '/projects/p4/01.webp' }, // Index 0
    { type: 'image', src: '/projects/p4/02.webp' }, // Index 1
    { type: 'image', src: '/projects/p4/03.webp' }, // Index 2
    { type: 'image', src: '/projects/p4/04.webp' }, // Index 3
    { type: 'video', src: '/projects/p4/05.mp4' }, // Index 4 (Solo Lightbox)
    { type: 'video', src: '/projects/p4/06.mp4' }, // Index 5 (Solo Lightbox)
  ],

  // === PROGETTO 5: CHLADNI MUSIK FEST ===
  "5": [
    { type: 'image', src: '/projects/p5/01.webp' }, // Index 0
    { type: 'image', src: '/projects/p5/02.webp' }, // Index 1
    { type: 'image', src: '/projects/p5/03.webp' }, // Index 2
    { type: 'image', src: '/projects/p5/04.webp' }, // Index 3
    { type: 'image', src: '/projects/p5/05.webp' }, // Index 4
    { type: 'image', src: '/projects/p5/06.webp' }, // Index 5
    { type: 'image', src: '/projects/p5/07.webp' }, // Index 6
    { type: 'image', src: '/projects/p5/08.webp' }, // Index 7
    { type: 'video', src: '/projects/p5/09.mp4' }, // Index 8 (Video - Solo Lightbox)
    { type: 'video', src: '/projects/p5/10.mp4' }, // Index 9 (Video - Solo Lightbox)
  ],

  // === PROGETTO 6: IO:BRAND ===
  "6": [
    { type: 'image', src: '/projects/p6/01.webp' }, // Index 0
    { type: 'image', src: '/projects/p6/02.webp' }, // Index 1
    { type: 'image', src: '/projects/p6/03.webp' }, // Index 2
    { type: 'image', src: '/projects/p6/04.webp' }, // Index 3
    { type: 'image', src: '/projects/p6/05.webp' }, // Index 4
    { type: 'image', src: '/projects/p6/06.webp' }, // Index 5
    { type: 'image', src: '/projects/p6/07.webp' }, // Index 6
    { type: 'image', src: '/projects/p6/08.webp' }, // Index 7
    { type: 'image', src: '/projects/p6/09.webp' }, // Index 8
    { type: 'image', src: '/projects/p6/10.webp' }, // Index 9 (Solo Lightbox)
  ],

  // === PROGETTO 7: DAY-DREAM ===
  "7": [
    { type: 'image', src: '/projects/p7/01.webp' }, // Index 0
    { type: 'image', src: '/projects/p7/02.webp' }, // Index 1
    { type: 'image', src: '/projects/p7/03.webp' }, // Index 2
    { type: 'image', src: '/projects/p7/04.webp' }, // Index 3
    { type: 'image', src: '/projects/p7/05.webp' }, // Index 4
    { type: 'image', src: '/projects/p7/06.webp' }, // Index 5
    { type: 'video', src: '/projects/p7/07.mp4' }, // Index 6 (VIDEO)
    { type: 'image', src: '/projects/p7/08.webp' }, // Index 7
    { type: 'image', src: '/projects/p7/09.webp' }, // Index 8
    { type: 'video', src: '/projects/p7/10.mp4' }, // Index 9 (VIDEO)
    { type: 'video', src: '/projects/p7/11.mp4' }, // Index 10 (VIDEO)
    { type: 'image', src: '/projects/p7/12.webp' }, // Index 11
    { type: 'image', src: '/projects/p7/13.webp' }, // Index 12
    { type: 'video', src: '/projects/p7/14.mp4' }, // Index 13 (VIDEO)
  ],

  // === PROGETTO 8: ALIENZ ===
  "8": [
    { type: 'image', src: '/projects/p8/01.webp' }, // Index 0
    { type: 'video', src: '/projects/p8/02.mp4' }, // Index 1
    { type: 'video', src: '/projects/p8/03.mp4' }, // Index 2
    { type: 'image', src: '/projects/p8/04.webp' }, // Index 3
    { type: 'image', src: '/projects/p8/05.webp' }, // Index 4
    { type: 'video', src: '/projects/p8/06.mp4' }, // Index 5
    { type: 'video', src: '/projects/p8/07.mp4' }, // Index 6
    { type: 'image', src: '/projects/p8/08.webp' }, // Index 7
    { type: 'image', src: '/projects/p8/09.webp' }, // Index 8
    { type: 'video', src: '/projects/p8/10.mp4' }, // Index 9
    { type: 'video', src: '/projects/p8/11.mp4' }, // Index 10
    { type: 'image', src: '/projects/p8/12.webp' }, // Index 11
    { type: 'image', src: '/projects/p8/13.webp' }, // Index 12
    { type: 'image', src: '/projects/p8/14.webp' }, // Index 13
    { type: 'image', src: '/projects/p8/15.webp' }, // Index 14
    { type: 'image', src: '/projects/p8/16.webp' }, // Index 15
    { type: 'image', src: '/projects/p8/17.webp' }, // Index 16
    { type: 'image', src: '/projects/p8/18.webp' }, // Index 17
    { type: 'image', src: '/projects/p8/19.webp' }, // Index 18
    { type: 'image', src: '/projects/p8/20.webp' }, // Index 19
    { type: 'image', src: '/projects/p8/21.webp' }, // Index 20
    { type: 'image', src: '/projects/p8/22.webp' }, // Index 21
    { type: 'image', src: '/projects/p8/23.webp' }, // Index 22
    { type: 'image', src: '/projects/p8/24.webp' }, // Index 23
    { type: 'image', src: '/projects/p8/25.webp' }, // Index 24
    { type: 'image', src: '/projects/p8/26.webp' }, // Index 25
  ],

  // === PROGETTO 9: VALLECHIARAA ===
  "9": [
    { type: 'image', src: '/projects/p9/01.webp' }, // Index 0
    { type: 'image', src: '/projects/p9/02.webp' }, // Index 1
    { type: 'video', src: '/projects/p9/03.mp4' }, // Index 2
    { type: 'image', src: '/projects/p9/04.webp' }, // Index 3
    { type: 'image', src: '/projects/p9/05.webp' }, // Index 4
    { type: 'image', src: '/projects/p9/06.webp' }, // Index 5
    { type: 'image', src: '/projects/p9/07.webp' }, // Index 6
    { type: 'image', src: '/projects/p9/08.webp' }, // Index 7
    { type: 'image', src: '/projects/p9/09.webp' }, // Index 8
    { type: 'image', src: '/projects/p9/10.webp' }, // Index 9
    { type: 'image', src: '/projects/p9/11.webp' }, // Index 10
    { type: 'image', src: '/projects/p9/12.webp' }, // Index 11
    { type: 'image', src: '/projects/p9/13.webp' }, // Index 12
    { type: 'image', src: '/projects/p9/14.webp' }, // Index 13
    { type: 'video', src: '/projects/p9/15.mp4' }, // Index 14
    { type: 'video', src: '/projects/p9/16.mp4' }, // Index 15
    { type: 'video', src: '/projects/p9/17.mp4' }, // Index 16
  ],


};

export interface ProjectInfo {
  id: string;
  title: string;
  year: string;
  cover: string;
  coverVideo?: string;
  coverVideos?: string[];
  shuffleCover?: boolean;
  hoverVideo?: string;
  bgColor: string;
}

export const PROJECTS_LIST: ProjectInfo[] = [
  {
    id: "1",
    title: "BODY OF EVIDENCE",
    year: "2025",
    cover: "/projects/p1/cover.webp",
    coverVideos: ["/projects/p1/01_cover.mp4", "/projects/p1/02_cover.mp4"],
    bgColor: "#E9E9E9"
  },
  {
    id: "2",
    title: "DIPARTIMENTO DI ARCHITETTURA",
    year: "2023",
    cover: "/projects/p2/cover.webp",
    bgColor: "#ffffff"
  },
  {
    id: "3",
    title: "IL SILENZIO NON ESISTE",
    year: "2025",
    cover: "/projects/p3/cover.webp",
    coverVideos: ["/projects/p3/02_cover.mp4", "/projects/p3/03_cover.mp4", "/projects/p3/06_cover.mp4"],
    shuffleCover: true,
    bgColor: "#f0f0f0"
  },
  {
    id: "4",
    title: "SAVE THE KEYS",
    year: "2025",
    cover: "/projects/p4/cover.webp",
    hoverVideo: "/projects/p4/05_cover.mp4",
    bgColor: "#fffbfbff"
  },
  {
    id: "5",
    title: "CHLADNI MUSIK FEST",
    year: "2024",
    cover: "/projects/p5/cover.webp",
    hoverVideo: "/projects/p5/09_cover.mp4",
    bgColor: "#FFFFFF"
  },
  {
    id: "6",
    title: "IO:BRAND",
    year: "2023",
    cover: "/projects/p6/01.webp",
    bgColor: "#F4F4F4"
  },
  {
    id: "7",
    title: "DAY-DREAM",
    year: "2023",
    cover: "/projects/p7/cover.webp",
    coverVideos: ["/projects/p7/07_cover.mp4", "/projects/p7/10_cover.mp4", "/projects/p7/11_cover.mp4"],
    shuffleCover: true,
    bgColor: "#ffffff"
  },
  {
    id: "8",
    title: "ALIENZ",
    year: "2021",
    cover: "/projects/p8/09.webp",
    coverVideo: "/projects/p8/02_cover.mp4",
    bgColor: "#ffffff"
  },
  {
    id: "9",
    title: "VALLECHIARA",
    year: "2026",
    cover: "/projects/p9/cover.webp",
    coverVideos: ["/projects/p9/short1_cover.mp4", "/projects/p9/short2_cover.mp4"],
    bgColor: "#ffffff"
  },
];