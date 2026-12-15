export const projects = {
  vr: {
    title: "Cyber Strike VR",
    category: "xr",
    platform: "Meta Quest 2 · 2022",
    summary: "A VR rhythm game where each swing has to connect before the target passes.",
    details:
      "I mapped tracked controller movement to in-game swings, checked collisions with incoming targets and tied hits to a running score and countdown. The recording shows my physical movements alongside the headset view.",
    tools: "Unity · C# · Oculus VR · Collision detection",
  },
  sushi: {
    title: "Sushi-Nads",
    category: "games",
    platform: "Android & WebGL · 2025–26",
    summary: "A cooking game about juggling orders and getting dishes out on time.",
    details:
      "I built and stabilised the game for Android and WebGL. I integrated social sign-in, collectible chef characters and session tracking on the Monad testnet so players could access those features through the game interface.",
    tools: "Unity · C# · WebGL · Privy · REST APIs",
  },
  furi: {
    title: "Furi-Fighter",
    category: "games",
    platform: "Multiplayer · 2024",
    summary: "A multiplayer battle royale with animal characters and a shared arena.",
    details:
      "I built the matchmaking and player progression systems with PlayFab. During a match, dedicated servers kept the action synchronised across clients. The clip shows movement and combat in the arena.",
    tools: "Unity · Photon · PlayFab · Dedicated servers",
  },
  portal: {
    title: "AR Portal",
    category: "xr",
    platform: "Mobile AR · 2021",
    summary: "A doorway you can place on the ground and walk through to enter a 360° scene.",
    details:
      "I used AR Foundation to detect a surface and anchor a doorway to it. As you move the phone through the threshold, the virtual room surrounds you. Turn around and the doorway still frames the real world.",
    tools: "Unity · C# · AR Foundation · Surface detection",
  },
  anatomy: {
    title: "Human Anatomy AR",
    category: "xr",
    platform: "Mobile AR · 2022",
    summary: "An interactive anatomy lesson with a 3D model placed in the learner’s room.",
    details:
      "I attached labels to the 3D figure in world space. Learners can move the phone around the model, select a body part and inspect a diagram and explanation alongside it.",
    tools: "Unity · C# · AR Foundation · World-space UI",
  },
  rpg: {
    title: "Intrant Inferis",
    category: "games",
    platform: "Action RPG · 2023–24",
    summary: "A mobile dungeon crawler built around short encounters and character progression.",
    details:
      "I led development from the initial Unity client to a playable vertical slice. I built combat, enemy behaviour and progression systems, and worked with blockchain engineers on wallet sign-in and rewards.",
    tools: "Unity · C# · NavMesh · Cinemachine · Solana",
  },
  race: {
    title: "APT-Horse",
    category: "games",
    platform: "Multiplayer · 2024",
    summary: "A multiplayer race with real-time simulation.",
    details:
      "I built the race simulation in Unity and connected it to a system that uses verifiable randomness on Aptos. I also designed the player staking system.",
    tools: "Unity · C# · Aptos · Multiplayer",
  },
} as const;

export type ProjectId = keyof typeof projects;
export const featured = ["vr", "sushi", "furi", "portal", "anatomy", "rpg"] as const;
export const reelOrder = ["vr", "sushi", "anatomy", "furi", "portal", "rpg"] as const;
