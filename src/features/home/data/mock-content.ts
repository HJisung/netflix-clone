import type { ContentItem, ContentSection } from "../types";

export const featuredContent = { description: "신호가 끊긴 도시의 밤, 네 명의 크리에이터가 기록한 단 하나의 주파수. 화면 너머의 이야기를 가장 먼저 만나보세요.", tags: ["Sci-Fi", "Creator Original", "4K"], rating: "15+", meta: "2h 08m" };
const content: ContentItem[] = [
  { id: "signal", title: "Signal After Dark", type: "Video", meta: "18m", rating: "15+", tags: ["Mystery", "4K"], palette: "from-[#061824] via-[#123848] to-[#bf3d21]", artwork: "NO SIGNAL" },
  { id: "seoul", title: "Seoul, 04:17", type: "Longform", meta: "1h 24m", rating: "12+", tags: ["City", "Documentary"], palette: "from-[#080b17] via-[#30234f] to-[#df6545]", artwork: "04:17" },
  { id: "motion", title: "Motion Study 01", type: "Shorts", meta: "0:48", rating: "All", tags: ["Dance", "Visual"], palette: "from-[#140917] via-[#721541] to-[#ff6f32]", artwork: "MOVE" },
  { id: "coast", title: "The Quiet Coast", type: "Photo Gallery", meta: "28 photos", rating: "All", tags: ["Nature", "35mm"], palette: "from-[#081414] via-[#365a57] to-[#d0a46b]", artwork: "COAST" },
  { id: "neon", title: "Neon Frequency", type: "Video", meta: "12m", rating: "15+", tags: ["Music", "Live"], palette: "from-[#10051c] via-[#41237a] to-[#d4145a]", artwork: "LIVE" },
  { id: "atlas", title: "Atlas of Small Things", type: "Longform", meta: "52m", rating: "All", tags: ["Essay", "Culture"], palette: "from-[#15120b] via-[#68522a] to-[#caa66a]", artwork: "ATLAS" },
  { id: "orbit", title: "Orbit / One Take", type: "Shorts", meta: "1:12", rating: "12+", tags: ["Film", "One Take"], palette: "from-[#02070f] via-[#0c3559] to-[#d05e3d]", artwork: "ORBIT" },
  { id: "faces", title: "Faces of Sunday", type: "Photo Gallery", meta: "42 photos", rating: "All", tags: ["Portrait", "Street"], palette: "from-[#17100e] via-[#704635] to-[#d69b70]", artwork: "SUNDAY" },
  { id: "deep", title: "Deep Blue Room", type: "Video", meta: "24m", rating: "12+", tags: ["Drama", "Indie"], palette: "from-[#040811] via-[#12335f] to-[#176b8e]", artwork: "BLUE" },
  { id: "paper", title: "Paper Planets", type: "Longform", meta: "1h 08m", rating: "All", tags: ["Craft", "Story"], palette: "from-[#17140f] via-[#665d4b] to-[#c9a46a]", artwork: "PAPER" },
];
const pick = (...ids: string[]) => ids.map((id) => content.find((item) => item.id === id)!);
export const contentSections: ContentSection[] = [
  { title: "Trending Now", eyebrow: "이번 주 가장 많이 본 콘텐츠", items: pick("signal", "seoul", "motion", "coast", "neon", "atlas") },
  { title: "Latest Uploads", eyebrow: "방금 도착한 새로운 시선", items: pick("orbit", "faces", "deep", "paper", "signal", "motion") },
  { title: "Longform", items: pick("seoul", "atlas", "paper", "deep", "coast") },
  { title: "Shorts", items: pick("motion", "orbit", "neon", "signal", "faces") },
  { title: "Photo Gallery", items: pick("coast", "faces", "atlas", "seoul", "paper") },
];
