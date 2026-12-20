"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const CV_URL = "/CV_Pierre_BOUDRAA_LinkedIn.pdf";

type Project = {
  number: string;
  name: string;
  stack: string;
  description: string;
  url: string;
  urlLabel?: string;
  sourceUrl?: string;
  sourceLabel?: string;
  isCodeOnly?: boolean;
  screenshot: string;
  metric?: string;
};

const projects: Project[] = [
  {
    number: "03",
    name: "La Bande à Moustache (Snake)",
    stack: "Next.js · TypeScript · Canvas 2D · Web Audio",
    description: "Snake dans l'univers Chats contre Chiens : déplacement interpolé entre les cases, file d'attente des virages, combos, niveaux avec obstacles et chiens qui patrouillent, sons synthétisés, jouable au doigt.",
    url: "https://snake-game-ebon-phi.vercel.app/",
    screenshot: "/screenshots/SnakeGame.png",
  },
  {
    number: "04",
    name: "Brutus contre l'Invasion (Space Invaders)",
    stack: "Next.js · TypeScript · Canvas 2D · Web Audio",
    description: "Shoot'em up dans l'univers Chats contre Chiens : boucle à pas fixe 120 Hz, boucliers destructibles au pixel près (masque de collision), bonus, boss toutes les 5 vagues avec attaque d'aspiration.",
    url: "https://space-invaders-tau-seven.vercel.app/",
    screenshot: "/screenshots/SpaceInvader.png",
  },
  {
    number: "05",
    name: "Brutus Croquettes (Pac-Man)",
    stack: "Next.js · TypeScript · Canvas 2D · Web Audio",
    description: "Labyrinthe généré à chaque niveau (DFS + braiding + symétrie miroir, accessibilité vérifiée), 4 IA de poursuite distinctes avec phases dispersion/poursuite, retour au panier par plus court chemin (BFS).",
    url: "https://pacman-game-orpin.vercel.app/",
    screenshot: "/screenshots/PacmanGame.png",
  },
  {
    number: "06",
    name: "Moustache le Magnifique (plateforme)",
    stack: "Next.js · TypeScript · Canvas 2D · Web Audio",
    description: "Jeu de plateforme à 4 niveaux et combat de boss : saut à hauteur variable, temps de grâce et saut mémorisé, vol plané, 3 types d'ennemis, blocs cassables, trampolines, points de contrôle, parallaxe.",
    url: "https://mario-game-chi-hazel.vercel.app/",
    screenshot: "/screenshots/MarioGame.png",
  },
  {
    number: "17",
    name: "La Grande Course (runner)",
    stack: "Next.js · TypeScript · three.js · Web Audio",
    description: "Runner à trois voies en 3D (three.js) : personnage modélisé avec ombrage cartoon et contours, cape animée, ombres et cycle jour/nuit ; génération d'obstacles qui garantit toujours une voie libre (vérifiée par simulation), bonus, gestes tactiles.",
    url: "https://runner-game-olive.vercel.app/",
    sourceUrl: "https://github.com/PierreBoudraa/runner-game",
    screenshot: "/screenshots/RunnerGame.png",
  },
  {
    number: "19",
    name: "L'Aspi Volant (shoot'em up)",
    stack: "JavaScript · Canvas 2D · Web Audio",
    description: "Shoot'em up horizontal à défilement automatique : Brutus pilote un aspirateur volant qui tire, aspire les chats légers et leurs pelotes dans un cône d'aspiration puis les recrache en projectile perçant. 3 niveaux décrits par un petit langage d'événements, décors en parallaxe, 2 boss à phases, points de contrôle, clavier, manette et tactile.",
    url: "https://aspi-volant.vercel.app/",
    sourceUrl: "https://github.com/PierreBoudraa/aspi-volant",
    screenshot: "/screenshots/AspiVolant.png",
  },
  {
    number: "20",
    name: "Croâ Express : la Rue des Matous",
    stack: "JavaScript · three.js · Web Audio",
    description: "Niveau du jeu de bouée Croâ Express transposé dans l'univers Chats contre Chiens : Brutus modélisé en 3D à partir de primitives three.js avec contours cartoon, décors du quartier rendus en instances (niches, arbres à chat, chats sur les berges), chats embusqués et pots de fleurs annoncés par leur ombre.",
    url: "https://croaexpresschatvschien.vercel.app/",
    sourceUrl: "https://github.com/PierreBoudraa/croaexpress_chatvschien",
    screenshot: "/screenshots/CroaChatsChiens.png",
  },
  {
    number: "21",
    name: "Memory Chats contre Chiens",
    stack: "JavaScript · CSS 3D · Web Audio",
    description: "Memory aux cartes retournées en CSS 3D : mode solo (coups, chrono, séries, records) et duel Équipe Chats contre Équipe Chiens où une paire de sa propre famille vaut double. 4 difficultés, grille recalculée pour tenir sur tout écran, jouable à la souris, au doigt ou au clavier.",
    url: "https://memory-1quw.vercel.app/",
    sourceUrl: "https://github.com/PierreBoudraa/memory",
    screenshot: "/screenshots/MemoryGame.png",
  },
  {
    number: "22",
    name: "Moustache le Magnifique 3D (plateforme 3D)",
    stack: "JavaScript · three.js · Web Audio",
    description: "Niveau de plateforme 3D en îles-dioramas : collisions boîtes et cylindres rangés dans une grille spatiale, simulées à pas fixe de 120 Hz (montée des marches, transport par les plateformes mobiles), caméra qui anticipe et évite les décors. Décor fusionné en 3 maillages, personnages en ombrage cartoon. Chaque passage du niveau est validé par un pilote automatique.",
    url: "https://moustache-le-magnifique-3d.vercel.app/",
    sourceUrl: "https://github.com/PierreBoudraa/Moustache-le-Magnifique-3D",
    screenshot: "/screenshots/Moustache3D.png",
  },
  {
    number: "23",
    name: "Tire la Goupille ! (logique)",
    stack: "JavaScript · Canvas 2D · Web Audio",
    description: "Jeu de goupilles façon « fausse pub » : retirer les goupilles dans le bon ordre pour nourrir Brutus. Croquettes, eau et lave simulées en billes par contraintes de position avec grille spatiale ; eau + lave = pierre, chats qui fuient l'eau ou volent les croquettes. 6 niveaux, chacun validé par simulation (la solution gagne, les mauvais ordres perdent).",
    url: "https://goupilles.vercel.app/",
    sourceUrl: "https://github.com/PierreBoudraa/goupilles",
    screenshot: "/screenshots/Goupilles.png",
  },
  {
    number: "24",
    name: "L'Armée de Brutus (portes à nombres 3D)",
    stack: "JavaScript · three.js · Web Audio",
    description: "Jeu 3D façon « fausse pub » : l'armée de chiens avance seule, on choisit les portes (+N, ×N, −N, ÷N) et on peut les améliorer en tirant dessus, avant d'affronter Duc Moustache. Soldats, chats et balles instanciés (un appel de dessin par type) ; équilibrage vérifié par trois pilotes automatiques.",
    url: "https://armee-brutus.vercel.app/",
    sourceUrl: "https://github.com/PierreBoudraa/armee-brutus",
    screenshot: "/screenshots/ArmeeBrutus.png",
  },
  {
    number: "07",
    name: "LivInParisDemo",
    stack: "Next.js · React · TypeScript",
    description: "Démo interactive : calcul d'itinéraire (Dijkstra) sur le réseau de métro parisien et dashboard de statistiques clients avec filtres, portés depuis le projet C# original.",
    url: "https://livinparis-demo.vercel.app/",
    sourceUrl: "https://github.com/PierreBoudraa/LivInParis",
    screenshot: "/screenshots/LivInParis.png",
  },
  {
    number: "08",
    name: "Prédiction Ligue 1 - Machine Learning",
    stack: "Python · scikit-learn · pandas",
    description: "Pipeline ML prédisant les résultats de Ligue 1 à partir de 10 ans de données historiques : rating Elo, forme récente, ensemble de modèles (Random Forest, HistGradientBoosting, Logistic Regression) validés par TimeSeriesSplit.",
    url: "https://github.com/PierreBoudraa/ligue1-prediction",
    isCodeOnly: true,
    screenshot: "/screenshots/ligue1-prediction.png",
    metric: "Random Forest : 59 % d'accuracy sur test temporel (saisons 2023-2024), soit +16 points vs baseline naïve (43 %).",
  },
  {
    number: "09",
    name: "ALTERDUNE - RPG tour par tour",
    stack: "C++ · Programmation orientée objet",
    description: "RPG console inspiré d'Undertale : système de combat FIGHT/ACT/ITEM/MERCY, bestiaire, contenu piloté par fichiers CSV (monstres, items, actions).",
    url: "https://github.com/PierreBoudraa/alterdune-rpg",
    isCodeOnly: true,
    screenshot: "/screenshots/alterdune.png",
  },
  {
    number: "10",
    name: "Ultimate Tic-Tac-Toe - Moteur C++ & IA",
    stack: "C++ · Python · PyTorch · pybind11",
    description: "Moteur de jeu en bitboards, générateur de données par exploration exhaustive, réseau de neurones (PyTorch) dont le forward pass est réimplémenté à la main en C++ pour l'inférence, exposé à Python via pybind11.",
    url: "https://github.com/PierreBoudraa/ultimate-tictactoe",
    isCodeOnly: true,
    screenshot: "/screenshots/ultimate-tictactoe.png",
  },
  {
    number: "11",
    name: "BOOGLE",
    stack: "Next.js · React · TypeScript pour la démo web, original en C#",
    description: "Démo web interactive du jeu de mots Boggle : recherche dichotomique et backtracking sur grille portés depuis le projet original en C#.",
    url: "https://boogle-demo.vercel.app/",
    sourceUrl: "https://github.com/PierreBoudraa/boogle-game",
    screenshot: "/screenshots/Boogle.png",
  },
  {
    number: "12",
    name: "Jeu d'échecs - Moteur C# & Blazor",
    stack: "C# · .NET 8 · Blazor WebAssembly, interface WPF d'origine",
    description: "Jeu d'échecs jouable dans le navigateur : roque, prise en passant, promotion, échec et mat, pat. Le moteur C# de la version WPF est compilé en WebAssembly avec Blazor et s'exécute côté client, sans serveur.",
    url: "https://pierreboudraa.github.io/mychessgame/",
    sourceUrl: "https://github.com/PierreBoudraa/mychessgame",
    screenshot: "/screenshots/chess.png",
  },
  {
    number: "13",
    name: "Détection d'objets en temps réel",
    stack: "Next.js · TensorFlow.js · COCO-SSD",
    description: "Détection d'objets via webcam, 100% côté client (aucun serveur). Modèle pré-entraîné COCO-SSD, très fiable sur les personnes (classe la mieux représentée dans le dataset d'entraînement), plus sensible au flou de mouvement sur les objets.",
    url: "https://object-detection-murex.vercel.app/",
    screenshot: "/screenshots/object-detection.png",
  },
  {
    number: "14",
    name: "Undercover Infinite",
    stack: "Next.js · React · TypeScript · Tailwind CSS",
    description: "Jeu de soirée Undercover jouable sur un seul téléphone : thèmes de mots générés par IA, rôle Mr White, phase de vote avec élimination et conditions de victoire.",
    url: "https://undercoverinfinite.vercel.app/",
    sourceUrl: "https://github.com/PierreBoudraa/undercoverinfinite",
    screenshot: "/screenshots/UndercoverInfinite.png",
  },
  {
    number: "26",
    name: "Video Lab - Montage vidéo assisté par IA",
    stack: "Python · FastAPI · faster-whisper · YuNet · FFmpeg · React · TypeScript",
    description: "Montage vidéo assisté par IA, entièrement en local, sans API. Undercover : indices affichés à l'instant où ils sont prononcés (transcription faster-whisper, alignement sur les indices attendus). Sous-titres automatiques stylés pour TikTok, Reels et Shorts, mots forts et emojis choisis automatiquement. Anonymisation : visages détectés (YuNet), suivis et cachés sous un emoji, un flou ou des pixels. Code privé.",
    url: "https://github.com/PierreBoudraa/videolab-showcase",
    urlLabel: "Présentation",
    sourceUrl: "https://github.com/PierreBoudraa/undercoverEditing",
    sourceLabel: "Code (version hackathon)",
    screenshot: "/screenshots/VideoLab.png",
    metric: "Anonymisation : 99,87 % des 65 755 visages détectés dans 4 vidéos entièrement couverts par leur masque. Mots calés à 48 ms en moyenne de leur début, sur une voix de synthèse.",
  },
  {
    number: "16",
    name: "Bobathon ESILV × Probabl × IBM - Scores moteurs Parkinson",
    stack: "Python · scikit-learn · skore · Kaggle",
    description: "Régression du score moteur de Parkinson sur 44 600 visites de 5 600 patients, évaluée en RMSE sur 11 013 visites inconnues. Validation croisée groupée par patient, détection et élimination d'une fuite de données, modèle en deux étages. Projet d'équipe (4), expériences tracées sur Skore Hub, développement assisté par IBM Bob.",
    url: "https://github.com/PierreBoudraa/bobathon",
    isCodeOnly: true,
    screenshot: "/screenshots/bobathon.png",
    metric: "RMSE ramenée de 16,5 à 3,87 en validation, 3,62 sur Kaggle.",
  },
  {
    number: "18",
    name: "Réseau de neurones from scratch - Chiffres manuscrits",
    stack: "Python · NumPy · JavaScript",
    description: "Réseau de neurones codé à la main en NumPy, sans framework de deep learning : forward pass, backpropagation vérifiée par gradient checking, régularisation L2 et dropout. Démo web : on dessine un chiffre et l'inférence tourne en JavaScript dans le navigateur, avec le même prétraitement que les images MNIST.",
    url: "https://pierreboudraa.github.io/mnist-from-scratch/web/",
    sourceUrl: "https://github.com/PierreBoudraa/mnist-from-scratch",
    screenshot: "/screenshots/mnist-from-scratch.png",
    metric: "98,17 % de précision sur les 10 000 images de test MNIST (98,02 % sans régularisation).",
  },
  {
    number: "25",
    name: "Prévision de la fréquentation du métro et du RER",
    stack: "Python · pandas · scikit-learn · JavaScript",
    description: "Prévision à 1-7 jours des validations sur le réseau ferré d'Île-de-France et ses 10 grands pôles, à partir de 11 ans et demi de données ouvertes IDFM (8 formats de fichiers harmonisés, zones d'arrêt renumérotées en 2025 et 2026). Gradient boosting avec jours fériés, ponts, vacances scolaires et événements connus à l'avance, validation dans le temps sans fuite de données, fourchette 80 % calibrée. Dashboard interactif.",
    url: "https://pierreboudraa.github.io/frequentation-idf/web/",
    sourceUrl: "https://github.com/PierreBoudraa/frequentation-idf",
    screenshot: "/screenshots/frequentation-idf.png",
    metric: "Test sur le 1er semestre 2026, jamais vu : 3,8 % d'erreur (WAPE) sur le réseau contre 8,2 % pour la prévision naïve ; 14 % contre 53 % les jours fériés.",
  },
  {
    number: "27",
    name: "Agent IA - Questions sur la fréquentation du métro et du RER",
    stack: "Python · FastAPI · pandas · LLM (tool calling) · Vercel",
    description: "On pose une question en français, un agent LLM appelle 7 outils pandas sur les données IDFM (classements, comparaisons, calendrier, prévisions du modèle) et répond. Le modèle ne calcule rien : un vérificateur contrôle que chaque chiffre de la réponse vient d'un résultat d'outil, sinon il demande une correction puis affiche un avertissement. Backend FastAPI avec la clé API côté serveur et des limites d'usage, jeu d'évaluation à réponses calculées, comparaison entre un modèle local (Ollama) et des modèles en ligne (Groq).",
    url: "https://agent-idf.vercel.app/",
    sourceUrl: "https://github.com/PierreBoudraa/agent-idf",
    screenshot: "/screenshots/agent-idf.png",
    metric: "15/16 bonnes réponses sur le jeu d'évaluation, dont 3 questions hors données refusées sans inventer, en 0,7 s (médiane) ; 14/16 pour un modèle local de 4 milliards de paramètres.",
  },
  {
    number: "28",
    name: "Scoring de crédit - Quels prêts financer ?",
    stack: "Python · SQL (DuckDB) · LightGBM · JavaScript",
    description: "Sélection de prêts par profit attendu, sur les données réelles de LendingClub. Un modèle de survie prévoit le risque de défaut trimestre par trimestre et apprend aussi sur les prêts encore en cours, sans utiliser leur issue future. Méthode choisie sur 2014, puis testée sur 2015. Démo web : on modifie un emprunteur fictif, le modèle tourne dans le navigateur et montre ce qui pèse dans la décision.",
    url: "https://pierreboudraa.github.io/scoring-credit/",
    sourceUrl: "https://github.com/PierreBoudraa/scoring-credit",
    screenshot: "/screenshots/scoring-credit.png",
    metric: "Test sur 283 173 prêts de 2015, en finançant la moitié des montants demandés : 2,16 % de rendement net contre 1,75 % avec les notes de LendingClub, soit 7,4 M$ de plus.",
  },
];

const linkClass = "text-[#8b8a99] hover:text-[#ffb400] transition-colors text-sm";
const monoStyle = { fontFamily: "var(--font-mono)" } as const;

const pick = (numbers: string[]) =>
  numbers
    .map((n) => projects.find((p) => p.number === n))
    .filter((p): p is Project => Boolean(p));

// Projets mis en avant, dans l'ordre d'affichage (par numéro).
const featuredProjects = pick(["28", "27", "25", "26"]);

// Les autres projets, regroupés par thème, dans l'ordre d'affichage.
const dataProjects = pick(["18", "16", "10", "08", "13"]);
const appProjects = pick(["07", "12", "11", "09", "14"]);
const gameProjects = pick(["22", "20", "24", "23", "17", "19", "05", "06", "04", "03", "21"]);

function ProjectLinks({ project, className }: { project: Project; className: string }) {
  return (
    <div className={className}>
      <a href={project.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {project.urlLabel ?? (project.isCodeOnly ? "Code" : "Démo")}
      </a>
      {project.sourceUrl && (
        <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {project.sourceLabel ?? "Code"}
        </a>
      )}
    </div>
  );
}

function ProjectRows({ title, items }: { title: string; items: Project[] }) {
  return (
    <section className="py-16 border-t border-[#2a2a38]">
      <p className="text-sm text-[#8b8a99] mb-8" style={monoStyle}>
        {title} : {items.length}
      </p>

      <div className="flex flex-col">
        {items.map((project, index) => (
          <div
            key={project.number}
            className="group flex items-start gap-6 py-6 border-b border-[#2a2a38] hover:bg-[#1b1b26] transition-colors px-2 -mx-2 rounded"
          >
            <span className="text-sm text-[#8b8a99] pt-1" style={monoStyle}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="relative w-28 h-20 shrink-0 rounded overflow-hidden bg-[#1b1b26] border border-[#2a2a38]">
              <Image
                src={project.screenshot}
                alt={`Aperçu du projet ${project.name}`}
                fill
                sizes="112px"
                className="object-contain"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-medium mb-1 group-hover:text-[#ffb400] transition-colors">
                {project.name}
              </h3>
              <p className="text-sm text-[#8b8a99] mb-2">{project.description}</p>
              {project.metric && (
                <p className="text-sm text-[#f3efe6] mb-2 border-l-2 border-[#59d9c4] pl-3">
                  {project.metric}
                </p>
              )}
              <p className="text-xs text-[#59d9c4]" style={monoStyle}>
                {project.stack}
              </p>
            </div>
            <ProjectLinks project={project} className="flex flex-col gap-1 items-end pt-1 shrink-0" />
          </div>
        ))}
      </div>
    </section>
  );
}

const roadmap = [
  { date: "À venir", title: "Agent IA", note: "Agent avec accès à des outils (recherche, calcul)." },
  { date: "À venir", title: "Mini-SaaS", note: "Un vrai produit, lancé et testé auprès d'utilisateurs." },
];

const stack = [
  "Python", "C++", "C#", "SQL", "PyTorch", "scikit-learn", "pandas", "NumPy",
  "Next.js", "React", "TypeScript", "Tailwind CSS", "FastAPI", "Git", "Vercel",
];

export default function Home() {
  const [typedText, setTypedText] = useState("");
  const fullText = "étudiant en ingénierie Data & IA";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 45);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen text-[#f3efe6]" style={{ fontFamily: "var(--font-display)" }}>
      <div className="max-w-3xl mx-auto px-6">
        {/* Navigation */}
        <nav className="flex justify-between items-center py-8">
          <span className="text-lg font-medium">Pierre BOUDRAÂ</span>
          <div className="flex gap-6 text-sm" style={monoStyle}>
            <a href="https://github.com/PierreBoudraa" target="_blank" rel="noopener noreferrer" className="text-[#8b8a99] hover:text-[#f3efe6] transition-colors">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/pierre-boudraa-783534326" target="_blank" rel="noopener noreferrer" className="text-[#8b8a99] hover:text-[#f3efe6] transition-colors">
              LinkedIn
            </a>
            <a href="mailto:pboudraa81@gmail.com" className="text-[#8b8a99] hover:text-[#f3efe6] transition-colors">
              pboudraa81@gmail.com
            </a>
          </div>
        </nav>

        {/* Hero */}
        <section className="py-20">
          <h1 className="text-4xl md:text-5xl font-medium leading-tight mb-6">
            Mon portfolio
          </h1>
          <p className="text-lg text-[#8b8a99] max-w-md mb-6">
            J&apos;apprends en travaillant sur un projet à la fois, je suis actuellement{" "}
            <span className="text-[#f3efe6]">{typedText}</span>
          </p>
          <p className="text-base text-[#8b8a99] max-w-xl mb-8">
            En 4<sup>e</sup> année de double diplôme ESILV / EMLV, je recherche un{" "}
            <span className="text-[#f3efe6]">stage de 4 à 6 mois à partir du 12 avril 2027 en Data Science / Machine Learning</span>.
          </p>
          <div className="flex flex-wrap gap-4 text-sm" style={monoStyle}>
            <a
              href={CV_URL}
              download
              className="px-4 py-2 rounded bg-[#ffb400] text-[#0f0f16] font-medium hover:opacity-90 transition-opacity"
            >
              Télécharger le CV
            </a>
            <a
              href="#projets"
              className="px-4 py-2 rounded border border-[#2a2a38] text-[#f3efe6] hover:bg-[#1b1b26] transition-colors"
            >
              Voir les projets
            </a>
          </div>
        </section>

        {/* Projets phares */}
        <section id="projets" className="py-16 border-t border-[#2a2a38]">
          <p className="text-sm text-[#59d9c4] mb-8" style={monoStyle}>
            Projets phares
          </p>

          <div className="grid gap-6 sm:grid-cols-2">
            {featuredProjects.map((project) => (
              <article
                key={project.number}
                className="group flex flex-col rounded border border-[#2a2a38] bg-[#14141c] hover:bg-[#1b1b26] transition-colors overflow-hidden"
              >
                <div className="relative w-full h-44 bg-[#1b1b26] border-b border-[#2a2a38]">
                  <Image
                    src={project.screenshot}
                    alt={`Aperçu du projet ${project.name}`}
                    fill
                    sizes="(min-width: 640px) 360px, 100vw"
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col flex-1 p-5">
                  <h3 className="text-lg font-medium mb-2 group-hover:text-[#ffb400] transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-sm text-[#8b8a99] mb-3">{project.description}</p>
                  {project.metric && (
                    <p className="text-sm text-[#f3efe6] mb-3 border-l-2 border-[#59d9c4] pl-3">
                      {project.metric}
                    </p>
                  )}
                  <p className="text-xs text-[#59d9c4] mb-4" style={monoStyle}>
                    {project.stack}
                  </p>
                  <ProjectLinks project={project} className="flex flex-wrap gap-x-4 gap-y-1 mt-auto" />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Autres projets, par thème */}
        <ProjectRows title="Data & IA" items={dataProjects} />
        <ProjectRows title="Applications & algorithmique" items={appProjects} />

        {/* Jeux web, repliés par défaut */}
        <section className="py-16 border-t border-[#2a2a38]">
          <details className="group/games">
            <summary
              className="flex items-baseline justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden"
              style={monoStyle}
            >
              <span className="text-sm text-[#8b8a99]">
                Jeux web, univers Chats contre Chiens : {gameProjects.length}
              </span>
              <span className="text-sm text-[#8b8a99] hover:text-[#ffb400] transition-colors">
                <span className="group-open/games:hidden">Afficher</span>
                <span className="hidden group-open/games:inline">Masquer</span>
              </span>
            </summary>
            <p className="text-sm text-[#8b8a99] mt-4 max-w-xl">
              Jeux jouables dans le navigateur, codés sans moteur de jeu : physique à pas fixe, génération
              procédurale, IA des ennemis, niveaux validés par des pilotes automatiques.
            </p>

            <div className="grid gap-4 sm:grid-cols-2 mt-8">
              {gameProjects.map((project) => (
                <article
                  key={project.number}
                  className="group flex flex-col rounded border border-[#2a2a38] bg-[#14141c] hover:bg-[#1b1b26] transition-colors overflow-hidden"
                >
                  <div className="relative w-full h-32 bg-[#1b1b26] border-b border-[#2a2a38]">
                    <Image
                      src={project.screenshot}
                      alt={`Aperçu du projet ${project.name}`}
                      fill
                      sizes="(min-width: 640px) 360px, 100vw"
                      className="object-contain"
                    />
                  </div>
                  <div className="flex flex-col flex-1 p-4">
                    <h3 className="text-base font-medium mb-2 group-hover:text-[#ffb400] transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-xs text-[#8b8a99] mb-3 line-clamp-4" title={project.description}>
                      {project.description}
                    </p>
                    <p className="text-xs text-[#59d9c4] mb-3" style={monoStyle}>
                      {project.stack}
                    </p>
                    <ProjectLinks project={project} className="flex gap-4 mt-auto" />
                  </div>
                </article>
              ))}
            </div>
          </details>
        </section>

        {/* Roadmap */}
        <section className="py-16 border-t border-[#2a2a38]">
          <p className="text-sm text-[#ffb400] mb-8" style={monoStyle}>
            Projets à venir :
          </p>

          <div className="flex flex-col gap-6">
            {roadmap.map((item, i) => (
              <div key={i} className="flex items-start gap-6">
                <span className="text-xs text-[#8b8a99] pt-1 w-16 shrink-0" style={monoStyle}>
                  {item.date}
                </span>
                <div>
                  <h4 className="text-base font-medium mb-1">{item.title}</h4>
                  <p className="text-sm text-[#8b8a99]">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stack */}
        <section className="py-16 border-t border-[#2a2a38]">
          <p className="text-sm text-[#8b8a99] mb-6" style={monoStyle}>
            Compétences techniques :
          </p>
          <div className="flex flex-wrap gap-3">
            {stack.map((tech) => (
              <span
                key={tech}
                className="text-sm px-3 py-1.5 bg-[#1b1b26] rounded text-[#f3efe6]"
                style={monoStyle}
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}