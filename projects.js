const projects = [
 [
  [
   "Qwen3 4B",
   "Python",
   "Node.js",
   "FFmpeg"
  ],
  "Rainy Explain",
  "Монгол яриа, бичвэр, зургаас 2D болон 3D тайлбар видео бүтээнэ.",
  "Turn Mongolian speech, text and images into animated explainers."
 ],
 [
  [
   "faster-whisper",
   "Qwen",
   "FFmpeg"
  ],
  "BoroDUB",
  "Киноны яриаг таньж, монгол хэлээр дуу оруулан MP4 үүсгэнэ.",
  "Dub films into Mongolian offline and export MP4."
 ],
 [
  [
   "Rust",
   "Win32",
   "SQLite"
  ],
  "Rainy Lens",
  "Windows-ийн дэмжигдсэн цэс, товч дээр монгол орчуулга давхарлана.",
  "Overlay Mongolian translations on supported Windows controls."
 ],
 [
  [
   "Next.js",
   "TypeScript",
   "PostgreSQL",
   "Higgsfield"
  ],
  "Rainy AI Video Studio",
  "Higgsfield ашиглан монгол хэлтэй студид AI видео бүтээнэ.",
  "Create AI videos in a Mongolian-language studio powered by Higgsfield."
 ],
 [
  [
   "ElevenLabs",
   "FastAPI",
   "FFmpeg"
  ],
  "Voice Studio",
  "ElevenLabs ашиглан монгол бичвэрийг яриа болгоно.",
  "Create Mongolian voiceovers with ElevenLabs."
 ],
 [
  [
   "Qwen3-4B",
   "Python",
   "Unsloth"
  ],
  "Rainy LLM",
  "Dive болон Lens-д зориулсан монгол хэлний загварын судалгаа.",
  "Mongolian language model research for Dive and Lens."
 ],
 [
  [
   "Rust",
   "Cargo",
   "Zstandard"
  ],
  "CIPHER-1",
  "Файлыг кодлох, буцаан задлах, бүтцийг нь шалгах командын мөрийн туршилтын хэрэгсэл. Zstandard горимоор том файлыг хэсэгчлэн шахаж, задална.",
  "An experimental command-line tool to encode, decode and inspect files. Optional Zstandard support compresses and decompresses large files in streams."
 ],
 [
  [
   "Next.js",
   "React",
   "TypeScript",
   "SQLite"
  ],
  "RAINY Chat",
  "Facebook, Instagram чатыг нэг дор удирдаж, хариултыг автоматжуулна.",
  "Manage Facebook and Instagram conversations and automate replies."
 ],
 [
  [
   "Python",
   "PySide6",
   "VTK"
  ],
  "Rainymine",
  "Өрөмдлөгийн өгөгдлөөр геологийн 3D загвар байгуулж, уурхайн тооцоо хийнэ.",
  "Build 3D geological models from drillhole data and run mining calculations."
 ],
 [
  [
   "MapLibre",
   "STAC",
   "NASA GIBS"
  ],
  "Earth Signal",
  "Нэг газрын хоёр өөр өдрийн хиймэл дагуулын зургийг харьцуулна.",
  "Compare satellite imagery of the same location across dates."
 ],
 [
  [
   "Rust",
   "Tauri"
  ],
  "Rainy PDF",
  "Монгол интерфейстэй офлайн PDF засварлагч.",
  "Edit PDFs offline with a Mongolian interface."
 ],
 [
  [
   "Node.js",
   "PostgreSQL",
   "FFmpeg"
  ],
  "Mongolia Monitor",
  "Монголын нээлттэй мэдээллийг нэгтгэн харуулна.",
  "Explore public data from across Mongolia."
 ],
 [
  [
   "Rust",
   "Windows x64"
  ],
  "Recover Lab",
  "Өгөгдөл сэргээх, SSD болон NAND судлах офлайн орчин.",
  "Offline data recovery and SSD and NAND research."
 ],
 [
  [
   "Next.js",
   "React",
   "PostgreSQL"
  ],
  "Agent CRM",
  "Үл хөдлөхийн агентын харилцагчийн бүртгэл.",
  "Mongolian client management for real estate agents."
 ],
 [
  [
   "Next.js",
   "TypeScript",
   "React"
  ],
  "Rainy Vista",
  "Архитектурын дүрслэл бүтээх хоёр хэлтэй AI студи.",
  "Bilingual AI studio for architectural visualization."
 ],
 [
  [
   "Next.js",
   "FastAPI",
   "PostgreSQL"
  ],
  "Carbon ESG",
  "Хүлэмжийн хийн ялгарал тооцох монгол платформ.",
  "Mongolian platform for greenhouse gas accounting."
 ],
 [
  [
   "Godot",
   "Windows"
  ],
  "UB Delivery",
  "Захиалгаа авч, хүргэлтийн дарааллаа сонгон хугацаатай уралдана.",
  "Pick up orders and plan a route against the clock."
 ],
 [
  [
   "Python",
   "CustomTkinter",
   "yt-dlp",
   "FFmpeg"
  ],
  "RAINY Downloader",
  "Видео, дууны холбоосоо оруулж, MP4 эсвэл MP3 формат, чанараа сонгоод татна. Монгол цэстэй Windows программд олон таталтыг дараалалд оруулж болно.",
  "A Mongolian-language Windows app for downloading video and audio. Choose MP4 or MP3, select quality and queue multiple links."
 ],
 [
  [
   "Three.js",
   "React",
   "TypeScript"
  ],
  "Boro Island",
  "Хархорумын хийцээс сэдэвлэсэн зургаан бүст воксель ертөнц.",
  "A six-zone voxel world inspired by Karakorum architecture."
 ],
 [
  [
   "Godot",
   "Windows x64"
  ],
  "Хүлэг",
  "Морин уралдааныг компьютер дээр тоглох боломж олгоно.",
  "Play a horse racing game on Windows."
 ],
 [
  [
   "Tauri",
   "Rust",
   "Whisper",
   "React"
  ],
  "RainyDive",
  "Монгол яриаг офлайнаар таньж, компьютерыг дуут командаар удирдахад тусална.",
  "Recognizes Mongolian speech offline for desktop voice commands."
 ],
 [
  [
   "Next.js",
   "Prisma",
   "SQLite"
  ],
  "Socialtool Store",
  "Дижитал хэрэгсэл хайж, видео заавар үзээд захиалах монгол онлайн дэлгүүр.",
  "Browse digital tools, watch video guides and place orders in a Mongolian storefront."
 ],
 [
  [
   "Next.js",
   "TypeScript",
   "Three.js"
  ],
  "Beauty Drop Mongolia",
  "Гоо сайхны шинэ цувралыг 3D орчинд гүйлгэн үзэх хоёр хэлтэй дэлгүүр.",
  "Swipe through limited beauty collections in a bilingual 3D storefront."
 ],
 [
  [
   "ElevenLabs",
   "Node.js",
   "Vite"
  ],
  "Pharmacy AI",
  "Эмийн сангийн киоск камер ашиглан шошго таньж, монгол хэлээр дуут мэдээлэл өгнө.",
  "A pharmacy kiosk that scans labels and provides spoken information in Mongolian."
 ]
]
