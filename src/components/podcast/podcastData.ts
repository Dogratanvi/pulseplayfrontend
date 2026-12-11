export interface PodcastEpisode {
  id: number;
  speakerName: string;
  role: string;
  company: string;
  tagline: string;
  categories: string[];
  avatar: string;
  episodeTitle: string;
  episodeTag?: string;
  duration?: string;
  spotifyEmbedUrl: string;
  youtubeUrl: string;
}

export const PODCAST_CATEGORIES = [
  "All",
  "Start-Ups",
  "Brands",
  "Creators",
  "Enterprise",
  "Academia",
  "Associations",
] as const;

export type PodcastCategory = (typeof PODCAST_CATEGORIES)[number];

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: 1,
    speakerName: "Richi Monani",
    role: "Co-Founder",
    company: "The Startup Ghar",
    tagline: "Building Communities That Empower Founders",
    categories: ["Start-Ups", "Creators"],
    avatar:
      "https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/06151259/richi.webp",
    episodeTitle:
      "Featuring Richi Monani and Ayush Singh, Co-founders of The Startup Ghar",
    episodeTag: "S1 E3",
    duration: "34:19",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/episode/6pNCM8W0ZeDJCySx5qP1SX?utm_source=generator&theme=0&si=09e7af9c39204e59",
    youtubeUrl: "https://www.youtube.com/watch?v=YNhsPXJt9Z8",
  },
  {
    id: 2,
    speakerName: "Ayush Singh",
    role: "Co-Founder",
    company: "The Startup Ghar",
    tagline: "Building Communities That Empower Founders",
    categories: ["Start-Ups", "Brands", "Enterprise", "Associations"],
    avatar:
      "https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/06151257/ayush.webp",
    episodeTitle:
      "Featuring Richi Monani and Ayush Singh, Co-founders of The Startup Ghar",
    episodeTag: "S1 E3",
    duration: "34:19",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/episode/6pNCM8W0ZeDJCySx5qP1SX?utm_source=generator&theme=0&si=09e7af9c39204e59",
    youtubeUrl: "https://www.youtube.com/watch?v=YNhsPXJt9Z8",
  },
  {
    id: 3,
    speakerName: "Sindhu Priyadharshini Sankar",
    role: "Co-Founder",
    company: "Koffee & Kalavaram",
    tagline:
      "Building A Community Where Women Connect, Belong, And Grow Together",
    categories: ["Start-Ups", "Creators"],
    avatar:
      "https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/06151300/sindhu.webp",
    episodeTitle: "S1 Ep6 | From 8 Registrations to 200 Women",
    episodeTag: "S1 Ep6",
    duration: "36:14",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/episode/5AwvQwzHtzfjSjQ1Qdlnzt?utm_source=generator&theme=0&si=be4cd1ec6a014b95",
    youtubeUrl: "https://youtu.be/mtCKUzmNcKI?si=qGxVdPO1NZxolWxq",
  },
  {
    id: 4,
    speakerName: "Sruthakeerthi Mohan Ram",
    role: "Co-Founder",
    company: "Koffee & Kalavaram",
    tagline:
      "Building A Community Where Women Connect, Belong, And Grow Together",
    categories: ["Creators", "Enterprise"],
    avatar:
      "https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/06151302/sruthakeerthi.webp",
    episodeTitle: "S1 Ep6 | From 8 Registrations to 200 Women",
    episodeTag: "S1 Ep6",
    duration: "36:14",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/episode/5AwvQwzHtzfjSjQ1Qdlnzt?utm_source=generator&theme=0&si=be4cd1ec6a014b95",
    youtubeUrl: "https://youtu.be/mtCKUzmNcKI?si=qGxVdPO1NZxolWxq",
  },
  {
    id: 5,
    speakerName: "Sagar Choudhury",
    role: "Co-Founder",
    company: "IIM Circle",
    tagline: "Building Strong Alumni And Founder Networks",
    categories: ["Academia", "Associations"],
    avatar:
      "https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/06151259/sagar.webp",
    episodeTitle:
      "S1 E5: Building IIM Circle with Soujanya, Sagar & Himanshu",
    episodeTag: "S1 E5",
    duration: "41:20",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/episode/5ExIGsHJxGSNUlNQgKOOm2?utm_source=generator&theme=0&si=83de262ecc9e4cf8",
    youtubeUrl: "https://www.youtube.com/watch?v=Q3wIjwwn-3E",
  },
  {
    id: 6,
    speakerName: "Himanshu Goyal",
    role: "Core Team Member",
    company: "IIM Circle",
    tagline: "Driving Engagement Across Thriving Communities",
    categories: ["Academia", "Associations"],
    avatar:
      "https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/06151258/himanshu.webp",
    episodeTitle:
      "S1 E5: Building IIM Circle with Soujanya, Sagar & Himanshu",
    episodeTag: "S1 E5",
    duration: "41:20",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/episode/5ExIGsHJxGSNUlNQgKOOm2?utm_source=generator&theme=0&si=83de262ecc9e4cf8",
    youtubeUrl: "https://www.youtube.com/watch?v=Q3wIjwwn-3E",
  },
  {
    id: 7,
    speakerName: "Soujanya P",
    role: "Co-Founder",
    company: "IIM Circle",
    tagline: "Connecting People Through Meaningful Communities",
    categories: ["Academia", "Creators", "Associations"],
    avatar:
      "https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/06151301/soujanya.webp",
    episodeTitle:
      "S1 E5: Building IIM Circle with Soujanya, Sagar & Himanshu",
    episodeTag: "S1 E5",
    duration: "41:20",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/episode/5ExIGsHJxGSNUlNQgKOOm2?utm_source=generator&theme=0&si=83de262ecc9e4cf8",
    youtubeUrl: "https://www.youtube.com/watch?v=Q3wIjwwn-3E",
  },
];

