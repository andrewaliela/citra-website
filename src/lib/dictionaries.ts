import type { Locale } from "./i18n";

export type BootLine = { kind: "prompt" | "ok" | "ready"; text: string };
export type Feature = { title: string; description: string };
export type Spec = { key: string; value: string };

export type Dictionary = {
  metaTitle: string;
  metaDescription: string;
  brand: string;
  heroEyebrow: string;
  heroTitle: string;
  heroTitleAccent: string;
  heroTagline: string;
  heroBody: string;
  terminalLabel: string;
  bootLog: BootLine[];
  languageLabel: string;
  aboutLabel: string;
  aboutHeading: string;
  aboutBody1: string;
  aboutBody2: string;
  configLabel: string;
  configArch: string;
  config: string;
  featuresLabel: string;
  featuresHeading: string;
  featuresBody: string;
  features: Feature[];
  specsLabel: string;
  specsHeading: string;
  specs: Spec[];
  ctaLabel: string;
  ctaHeading: string;
  ctaBody: string;
  ctaPrimary: string;
  ctaSecondary: string;
  footerLeft: string;
  footerRight: string;
};

/**
 * The `config` block is a literal configuration file and the boot prompt is a
 * literal command, so they are intentionally identical in every locale. All
 * editorial copy below is translated per locale; nothing falls back to English.
 */
const CONFIG = `[kernel]
name        = citra-os
arch        = i686
lang        = c++17 + x86 asm
boot        = multiboot (grub)
display     = vga text 80x25
heap        = 64 kb
tasks       = 16
fs          = in-memory inode
security    = signature scanner
shell       = 14 commands`;

const BOOT_PROMPT = "$ qemu-system-i386 -kernel citra.bin";

const en: Dictionary = {
  metaTitle: "Citra OS - Bare-Metal Operating System",
  metaDescription:
    "Citra OS - A bare-metal x86 operating system built from scratch in C++ and x86 assembly.",
  brand: "Citra OS",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "A bare-metal operating system built from scratch",
  heroBody:
    "A minimalist x86 kernel written in C++17 and x86 assembly. It boots directly on hardware or under QEMU, with no host OS underneath.",
  terminalLabel: "citra - boot.log",
  bootLog: [
    { kind: "prompt", text: BOOT_PROMPT },
    { kind: "ok", text: "citra: multiboot handoff" },
    { kind: "ok", text: "citra: vga text mode 80x25" },
    { kind: "ok", text: "citra: idt - 256 gates" },
    { kind: "ok", text: "citra: heap allocator - 64 kb" },
    { kind: "ok", text: "citra: scheduler - 16 tasks" },
    { kind: "ok", text: "citra: in-memory filesystem" },
    { kind: "ok", text: "citra: security scanner armed" },
    { kind: "ready", text: "citra: shell ready - 14 commands" },
  ],
  languageLabel: "Language",
  aboutLabel: "01 - about",
  aboutHeading: "What is Citra OS?",
  aboutBody1:
    "Citra OS is a from-scratch, bare-metal operating system for x86 (i686) hardware. It boots directly on real machines or under QEMU with no underlying operating system. Every byte of the kernel, from the GRUB handoff to the interactive shell, is hand-written in C++17 and x86 assembly.",
  aboutBody2:
    "It is an open-source hobby project by Andrew Aliela, built to demonstrate the core concepts of operating systems: interrupts, memory management, multitasking, filesystems, and security. All of it fits in a few thousand lines of freestanding code.",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: CONFIG,
  featuresLabel: "02 - features",
  featuresHeading: "What's under the hood",
  featuresBody:
    "Every subsystem is implemented from scratch. No borrowed kernels, no legacy code. Just bare-metal engineering.",
  features: [
    {
      title: "Bare-Metal Boot",
      description:
        "Multiboot-compliant handoff via GRUB. Citra takes control of the machine from the first instruction, with no host OS underneath.",
    },
    {
      title: "Hardware Abstraction",
      description:
        "Direct VGA text-mode display and PS/2 keyboard drivers talk to real hardware, with no BIOS calls after boot.",
    },
    {
      title: "Interrupt System",
      description:
        "A full IDT with PIC remapping and IRQ handling routes every hardware interrupt through the kernel.",
    },
    {
      title: "Memory Management",
      description:
        "A custom 64 KB heap allocator manages kernel memory with explicit allocation and release.",
    },
    {
      title: "Multitasking",
      description:
        "A cooperative scheduler juggles up to 16 concurrent tasks with full context switching.",
    },
    {
      title: "Filesystem",
      description:
        "An in-memory, inode-based filesystem provides hierarchical storage without a disk driver.",
    },
    {
      title: "Security Engine",
      description:
        "A signature-based scanner inspects loaded content against known-bad patterns at runtime.",
    },
    {
      title: "Interactive Shell",
      description:
        "A built-in shell with 14 commands for exploring the system, including memory dumps and task listing.",
    },
  ],
  specsLabel: "03 - tech stack",
  specsHeading: "System specifications",
  specs: [
    { key: "Architecture", value: "x86 (i686)" },
    { key: "Language", value: "C++17 + x86 Assembly" },
    { key: "Display", value: "VGA Text Mode 80x25" },
    { key: "Memory", value: "64 KB custom heap" },
    { key: "Tasks", value: "16 max" },
    { key: "Compiler", value: "i686-elf-gcc/g++" },
  ],
  ctaLabel: "04 - get started",
  ctaHeading: "Boot it yourself",
  ctaBody:
    "The source is open and the build is reproducible. Clone the repo, compile with the i686-elf toolchain, and boot it in QEMU, or follow along with the docs.",
  ctaPrimary: "View on GitHub",
  ctaSecondary: "Visit Live Site",
  footerLeft: "$ citra-os - open-source hobby OS by Andrew Aliela",
  footerRight: "c++17 · x86 asm · i686",
};

const sw: Dictionary = {
  metaTitle: "Citra OS - Mfumo wa Uendeshaji wa Bare-Metal",
  metaDescription:
    "Citra OS - Mfumo wa uendeshaji wa x86 wa bare-metal uliojengwa tangu mwanzo kwa C++ na x86 assembly.",
  brand: "Citra OS",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "Mfumo wa uendeshaji wa bare-metal uliojengwa tangu mwanzo",
  heroBody:
    "Kiini kidogo cha x86 kilichoandikwa kwa C++17 na x86 assembly. Huanzisha moja kwa moja kwenye maunzi au chini ya QEMU, bila mfumo mwingine wa uendeshaji chini yake.",
  terminalLabel: "citra - boot.log",
  bootLog: [
    { kind: "prompt", text: BOOT_PROMPT },
    { kind: "ok", text: "citra: mkabidhiano wa multiboot" },
    { kind: "ok", text: "citra: hali ya maandishi ya VGA 80x25" },
    { kind: "ok", text: "citra: idt - milango 256" },
    { kind: "ok", text: "citra: kitenga kumbukumbu - KB 64" },
    { kind: "ok", text: "citra: ratibu - kazi 16" },
    { kind: "ok", text: "citra: mfumo wa faili kwenye kumbukumbu" },
    { kind: "ok", text: "citra: skana ya usalama iko tayari" },
    { kind: "ready", text: "citra: ganda liko tayari - amri 14" },
  ],
  languageLabel: "Lugha",
  aboutLabel: "01 - kuhusu",
  aboutHeading: "Citra OS ni nini?",
  aboutBody1:
    "Citra OS ni mfumo wa uendeshaji wa bare-metal wa x86 (i686) uliojengwa tangu mwanzo. Huanzisha moja kwa moja kwenye mashine halisi au chini ya QEMU bila mfumo mwingine wa uendeshaji. Kila baiti ya kiini, kutoka mkabidhiano wa GRUB hadi ganda la kuingiliana, imeandikwa kwa mkono kwa C++17 na x86 assembly.",
  aboutBody2:
    "Ni mradi wa hobby wa chanzo wazi wa Andrew Aliela, uliojengwa ili kuonyesha dhana za msingi za mifumo ya uendeshaji: kukatiza, usimamizi wa kumbukumbu, kazi nyingi kwa wakati mmoja, mifumo ya faili na usalama. Yote hii inafaa katika maelfu machache ya mistari ya kanuni isiyoegemea mfumo.",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: CONFIG,
  featuresLabel: "02 - vipengele",
  featuresHeading: "Kilicho ndani",
  featuresBody:
    "Kila sehemu imetekelezwa tangu mwanzo. Hakuna kiini kilichokopwa, hakuna kanuni za zamani. Uhandisi wa bare-metal tu.",
  features: [
    {
      title: "Kuanzisha Bare-Metal",
      description:
        "Mkabidhiano unaozingatia multiboot kupitia GRUB. Citra inachukua udhibiti wa mashine tangu maagizo ya kwanza, bila mfumo mwingine wa uendeshaji chini yake.",
    },
    {
      title: "Tabaka la Kufupisha Maunzi",
      description:
        "Onyesho la maandishi la VGA moja kwa moja na viendeshi vya kibodi vya PS/2 huzungumza na maunzi halisi, bila simu za BIOS baada ya kuanzisha.",
    },
    {
      title: "Mfumo wa Kukatiza",
      description:
        "IDT kamili yenye uwekaji upya wa PIC na ushughulikiaji wa IRQ huelekeza kila kukatiza kwa maunzi kupitia kiini.",
    },
    {
      title: "Usimamizi wa Kumbukumbu",
      description:
        "Kitenga kumbukumbu maalum cha KB 64 husimamia kumbukumbu ya kiini kwa ugawaji na uachishaji wazi.",
    },
    {
      title: "Kazi Nyingi",
      description:
        "Ratibu wa ushirikiano hushughulikia hadi kazi 16 kwa wakati mmoja na ubadilishaji kamili wa muktadha.",
    },
    {
      title: "Mfumo wa Faili",
      description:
        "Mfumo wa faili wa inode kwenye kumbukumbu hutoa hifadhi iliyopangwa kwa viwango bila kiendeshi cha diski.",
    },
    {
      title: "Injini ya Usalama",
      description:
        "Skana inayotumia saini hukagua maudhui yanayopakiwa dhidi ya mifumo inayojulikana kuwa hatari wakati wa uendeshaji.",
    },
    {
      title: "Ganda la Kuingiliana",
      description:
        "Ganda lililojengwa ndani lenye amri 14 za kuchunguza mfumo, ikiwa ni pamoja na kutupa kumbukumbu na orodha ya kazi.",
    },
  ],
  specsLabel: "03 - teknolojia zilizotumika",
  specsHeading: "Vipimo vya mfumo",
  specs: [
    { key: "Usanifu", value: "x86 (i686)" },
    { key: "Lugha", value: "C++17 + x86 Assembly" },
    { key: "Onyesho", value: "Hali ya maandishi ya VGA 80x25" },
    { key: "Kumbukumbu", value: "Kitenga maalum cha KB 64" },
    { key: "Kazi", value: "Hadi 16" },
    { key: "Kikusanyaji", value: "i686-elf-gcc/g++" },
  ],
  ctaLabel: "04 - anza",
  ctaHeading: "Ianzishe mwenyewe",
  ctaBody:
    "Chanzo kiko wazi na ujenzi unaweza kurudiwa. Nakili hazina, ikusanye kwa zana ya i686-elf, na uianzishe kwenye QEMU, au fuata nyaraka.",
  ctaPrimary: "Tazama kwenye GitHub",
  ctaSecondary: "Tembelea Tovuti ya Moja kwa Moja",
  footerLeft: "$ citra-os - mfumo wa hobby wa chanzo wazi wa Andrew Aliela",
  footerRight: "c++17 · x86 asm · i686",
};

const fr: Dictionary = {
  metaTitle: "Citra OS - Système d'exploitation bare-metal",
  metaDescription:
    "Citra OS - Un système d'exploitation x86 bare-metal construit de zéro en C++ et assembleur x86.",
  brand: "Citra OS",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "Un système d'exploitation bare-metal construit de zéro",
  heroBody:
    "Un noyau x86 minimaliste écrit en C++17 et en assembleur x86. Il démarre directement sur le matériel ou sous QEMU, sans système d'exploitation hôte.",
  terminalLabel: "citra - boot.log",
  bootLog: [
    { kind: "prompt", text: BOOT_PROMPT },
    { kind: "ok", text: "citra: transfert multiboot" },
    { kind: "ok", text: "citra: mode texte VGA 80x25" },
    { kind: "ok", text: "citra: idt - 256 portes" },
    { kind: "ok", text: "citra: allocateur de tas - 64 Ko" },
    { kind: "ok", text: "citra: ordonnanceur - 16 tâches" },
    { kind: "ok", text: "citra: système de fichiers en mémoire" },
    { kind: "ok", text: "citra: analyseur de sécurité armé" },
    { kind: "ready", text: "citra: shell prêt - 14 commandes" },
  ],
  languageLabel: "Langue",
  aboutLabel: "01 - à propos",
  aboutHeading: "Qu'est-ce que Citra OS ?",
  aboutBody1:
    "Citra OS est un système d'exploitation bare-metal pour matériel x86 (i686) construit de zéro. Il démarre directement sur de vraies machines ou sous QEMU, sans système d'exploitation sous-jacent. Chaque octet du noyau, du transfert GRUB au shell interactif, est écrit à la main en C++17 et en assembleur x86.",
  aboutBody2:
    "C'est un projet de loisir open source d'Andrew Aliela, créé pour démontrer les concepts fondamentaux des systèmes d'exploitation : interruptions, gestion de la mémoire, multitâche, systèmes de fichiers et sécurité. Tout tient en quelques milliers de lignes de code autonome.",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: CONFIG,
  featuresLabel: "02 - fonctionnalités",
  featuresHeading: "Sous le capot",
  featuresBody:
    "Chaque sous-système est implémenté de zéro. Aucun noyau emprunté, aucun code hérité. Rien que de l'ingénierie bare-metal.",
  features: [
    {
      title: "Démarrage bare-metal",
      description:
        "Transfert conforme multiboot via GRUB. Citra prend le contrôle de la machine dès la première instruction, sans système d'exploitation hôte.",
    },
    {
      title: "Couche d'abstraction matérielle",
      description:
        "L'affichage en mode texte VGA et les pilotes de clavier PS/2 parlent directement au matériel réel, sans appels BIOS après le démarrage.",
    },
    {
      title: "Système d'interruptions",
      description:
        "Une IDT complète avec remappage du PIC et gestion des IRQ achemine chaque interruption matérielle vers le noyau.",
    },
    {
      title: "Gestion de la mémoire",
      description:
        "Un allocateur de tas personnalisé de 64 Ko gère la mémoire du noyau avec allocation et libération explicites.",
    },
    {
      title: "Multitâche",
      description:
        "Un ordonnanceur coopératif jongle avec jusqu'à 16 tâches simultanées et un changement de contexte complet.",
    },
    {
      title: "Système de fichiers",
      description:
        "Un système de fichiers en mémoire basé sur les inodes offre un stockage hiérarchique sans pilote de disque.",
    },
    {
      title: "Moteur de sécurité",
      description:
        "Un analyseur basé sur les signatures inspecte le contenu chargé par rapport à des motifs connus comme malveillants pendant l'exécution.",
    },
    {
      title: "Shell interactif",
      description:
        "Un shell intégré avec 14 commandes pour explorer le système, dont les vidages mémoire et la liste des tâches.",
    },
  ],
  specsLabel: "03 - pile technique",
  specsHeading: "Spécifications du système",
  specs: [
    { key: "Architecture", value: "x86 (i686)" },
    { key: "Langage", value: "C++17 + assembleur x86" },
    { key: "Affichage", value: "Mode texte VGA 80x25" },
    { key: "Mémoire", value: "Tas personnalisé de 64 Ko" },
    { key: "Tâches", value: "16 max." },
    { key: "Compilateur", value: "i686-elf-gcc/g++" },
  ],
  ctaLabel: "04 - pour commencer",
  ctaHeading: "Démarrez-le vous-même",
  ctaBody:
    "Le source est ouvert et la compilation est reproductible. Clonez le dépôt, compilez avec la chaîne d'outils i686-elf et démarrez-le dans QEMU, ou suivez la documentation.",
  ctaPrimary: "Voir sur GitHub",
  ctaSecondary: "Visiter le site en direct",
  footerLeft: "$ citra-os - OS de loisir open source par Andrew Aliela",
  footerRight: "c++17 · x86 asm · i686",
};

const es: Dictionary = {
  metaTitle: "Citra OS - Sistema operativo bare-metal",
  metaDescription:
    "Citra OS - Un sistema operativo x86 bare-metal construido desde cero en C++ y ensamblador x86.",
  brand: "Citra OS",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "Un sistema operativo bare-metal construido desde cero",
  heroBody:
    "Un kernel x86 minimalista escrito en C++17 y ensamblador x86. Arranca directamente en el hardware o bajo QEMU, sin ningún sistema operativo anfitrión.",
  terminalLabel: "citra - boot.log",
  bootLog: [
    { kind: "prompt", text: BOOT_PROMPT },
    { kind: "ok", text: "citra: entrega multiboot" },
    { kind: "ok", text: "citra: modo texto VGA 80x25" },
    { kind: "ok", text: "citra: idt - 256 puertas" },
    { kind: "ok", text: "citra: asignador de montón - 64 KB" },
    { kind: "ok", text: "citra: planificador - 16 tareas" },
    { kind: "ok", text: "citra: sistema de archivos en memoria" },
    { kind: "ok", text: "citra: escáner de seguridad activado" },
    { kind: "ready", text: "citra: shell listo - 14 comandos" },
  ],
  languageLabel: "Idioma",
  aboutLabel: "01 - acerca de",
  aboutHeading: "¿Qué es Citra OS?",
  aboutBody1:
    "Citra OS es un sistema operativo bare-metal para hardware x86 (i686) construido desde cero. Arranca directamente en máquinas reales o bajo QEMU, sin ningún sistema operativo subyacente. Cada byte del kernel, desde la entrega de GRUB hasta el shell interactivo, está escrito a mano en C++17 y ensamblador x86.",
  aboutBody2:
    "Es un proyecto de afición de código abierto de Andrew Aliela, creado para demostrar los conceptos fundamentales de los sistemas operativos: interrupciones, gestión de memoria, multitarea, sistemas de archivos y seguridad. Todo cabe en unos pocos miles de líneas de código autónomo.",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: CONFIG,
  featuresLabel: "02 - características",
  featuresHeading: "Qué hay bajo el capó",
  featuresBody:
    "Cada subsistema está implementado desde cero. Sin kernels prestados, sin código heredado. Pura ingeniería bare-metal.",
  features: [
    {
      title: "Arranque bare-metal",
      description:
        "Entrega compatible con multiboot mediante GRUB. Citra toma el control de la máquina desde la primera instrucción, sin sistema operativo anfitrión.",
    },
    {
      title: "Capa de abstracción de hardware",
      description:
        "La pantalla en modo texto VGA y los controladores de teclado PS/2 se comunican con el hardware real, sin llamadas BIOS tras el arranque.",
    },
    {
      title: "Sistema de interrupciones",
      description:
        "Una IDT completa con remapeo del PIC y gestión de IRQ enruta cada interrupción de hardware a través del kernel.",
    },
    {
      title: "Gestión de memoria",
      description:
        "Un asignador de montón personalizado de 64 KB gestiona la memoria del kernel con asignación y liberación explícitas.",
    },
    {
      title: "Multitarea",
      description:
        "Un planificador cooperativo gestiona hasta 16 tareas simultáneas con cambio de contexto completo.",
    },
    {
      title: "Sistema de archivos",
      description:
        "Un sistema de archivos en memoria basado en inodes ofrece almacenamiento jerárquico sin controlador de disco.",
    },
    {
      title: "Motor de seguridad",
      description:
        "Un escáner basado en firmas inspecciona el contenido cargado buscando patrones maliciosos conocidos en tiempo de ejecución.",
    },
    {
      title: "Shell interactivo",
      description:
        "Un shell integrado con 14 comandos para explorar el sistema, incluidos volcados de memoria y listado de tareas.",
    },
  ],
  specsLabel: "03 - stack tecnológico",
  specsHeading: "Especificaciones del sistema",
  specs: [
    { key: "Arquitectura", value: "x86 (i686)" },
    { key: "Lenguaje", value: "C++17 + ensamblador x86" },
    { key: "Pantalla", value: "Modo texto VGA 80x25" },
    { key: "Memoria", value: "Montón personalizado de 64 KB" },
    { key: "Tareas", value: "16 como máximo" },
    { key: "Compilador", value: "i686-elf-gcc/g++" },
  ],
  ctaLabel: "04 - empezar",
  ctaHeading: "Arráncalo tú mismo",
  ctaBody:
    "El código está abierto y la compilación es reproducible. Clona el repositorio, compílalo con la cadena de herramientas i686-elf y arráncalo en QEMU, o sigue la documentación.",
  ctaPrimary: "Ver en GitHub",
  ctaSecondary: "Visitar el sitio en vivo",
  footerLeft: "$ citra-os - OS de afición de código abierto por Andrew Aliela",
  footerRight: "c++17 · x86 asm · i686",
};

const de: Dictionary = {
  metaTitle: "Citra OS - Bare-Metal-Betriebssystem",
  metaDescription:
    "Citra OS - Ein von Grund auf in C++ und x86-Assembler entwickeltes Bare-Metal-x86-Betriebssystem.",
  brand: "Citra OS",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "Ein von Grund auf entwickeltes Bare-Metal-Betriebssystem",
  heroBody:
    "Ein minimalistischer x86-Kernel, geschrieben in C++17 und x86-Assembler. Er startet direkt auf der Hardware oder unter QEMU, ohne ein darunter liegendes Betriebssystem.",
  terminalLabel: "citra - boot.log",
  bootLog: [
    { kind: "prompt", text: BOOT_PROMPT },
    { kind: "ok", text: "citra: Multiboot-Übergabe" },
    { kind: "ok", text: "citra: VGA-Textmodus 80x25" },
    { kind: "ok", text: "citra: IDT - 256 Gates" },
    { kind: "ok", text: "citra: Heap-Allocator - 64 KB" },
    { kind: "ok", text: "citra: Scheduler - 16 Aufgaben" },
    { kind: "ok", text: "citra: Dateisystem im Speicher" },
    { kind: "ok", text: "citra: Security-Scanner aktiv" },
    { kind: "ready", text: "citra: Shell bereit - 14 Befehle" },
  ],
  languageLabel: "Sprache",
  aboutLabel: "01 - über",
  aboutHeading: "Was ist Citra OS?",
  aboutBody1:
    "Citra OS ist ein von Grund auf entwickeltes Bare-Metal-Betriebssystem für x86-Hardware (i686). Es startet direkt auf echten Maschinen oder unter QEMU, ohne ein darunter liegendes Betriebssystem. Jedes Byte des Kerns, von der GRUB-Übergabe bis zur interaktiven Shell, ist von Hand in C++17 und x86-Assembler geschrieben.",
  aboutBody2:
    "Es ist ein Open-Source-Hobbyprojekt von Andrew Aliela, das die Grundkonzepte von Betriebssystemen demonstrieren soll: Interrupts, Speicherverwaltung, Multitasking, Dateisysteme und Sicherheit. All das passt in ein paar tausend Zeilen freistehenden Code.",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: CONFIG,
  featuresLabel: "02 - funktionen",
  featuresHeading: "Was unter der Haube steckt",
  featuresBody:
    "Jedes Subsystem ist von Grund auf implementiert. Keine geliehenen Kerne, kein Altcode. Reine Bare-Metal-Entwicklung.",
  features: [
    {
      title: "Bare-Metal-Boot",
      description:
        "Multiboot-konforme Übergabe über GRUB. Citra übernimmt die Maschine ab der ersten Anweisung, ohne ein darunter liegendes Betriebssystem.",
    },
    {
      title: "Hardware-Abstraktion",
      description:
        "Direkte VGA-Textmodus-Ausgabe und PS/2-Tastaturtreiber sprechen die echte Hardware an, ohne BIOS-Aufrufe nach dem Start.",
    },
    {
      title: "Interrupt-System",
      description:
        "Eine vollständige IDT mit PIC-Neuzuordnung und IRQ-Behandlung leitet jeden Hardware-Interrupt durch den Kernel.",
    },
    {
      title: "Speicherverwaltung",
      description:
        "Ein eigener 64-KB-Heap-Allocator verwaltet den Kernelspeicher mit expliziter Zuweisung und Freigabe.",
    },
    {
      title: "Multitasking",
      description:
        "Ein kooperativer Scheduler verwaltet bis zu 16 gleichzeitige Aufgaben mit vollständigem Kontextwechsel.",
    },
    {
      title: "Dateisystem",
      description:
        "Ein Inode-basiertes Dateisystem im Speicher bietet hierarchische Ablage ohne Festplattentreiber.",
    },
    {
      title: "Sicherheits-Engine",
      description:
        "Ein signaturbasierter Scanner prüft geladene Inhalte zur Laufzeit gegen bekannte Schadensmuster.",
    },
    {
      title: "Interaktive Shell",
      description:
        "Eine eingebaute Shell mit 14 Befehlen zum Erkunden des Systems, einschließlich Speicherauszügen und Aufgabenliste.",
    },
  ],
  specsLabel: "03 - technik-stack",
  specsHeading: "Systemspezifikationen",
  specs: [
    { key: "Architektur", value: "x86 (i686)" },
    { key: "Sprache", value: "C++17 + x86-Assembler" },
    { key: "Anzeige", value: "VGA-Textmodus 80x25" },
    { key: "Speicher", value: "Eigener 64-KB-Heap" },
    { key: "Aufgaben", value: "Max. 16" },
    { key: "Compiler", value: "i686-elf-gcc/g++" },
  ],
  ctaLabel: "04 - loslegen",
  ctaHeading: "Starte es selbst",
  ctaBody:
    "Der Quellcode ist offen und der Build reproduzierbar. Klone das Repository, kompiliere es mit der i686-elf-Toolchain und starte es in QEMU oder folge der Dokumentation.",
  ctaPrimary: "Auf GitHub ansehen",
  ctaSecondary: "Live-Seite besuchen",
  footerLeft: "$ citra-os - Open-Source-Hobby-OS von Andrew Aliela",
  footerRight: "c++17 · x86 asm · i686",
};

const ja: Dictionary = {
  metaTitle: "Citra OS - ベアメタルオペレーティングシステム",
  metaDescription:
    "Citra OS - C++とx86アセンブリでゼロから構築したベアメタルx86オペレーティングシステムです。",
  brand: "Citra OS",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "ゼロから構築したベアメタルオペレーティングシステム",
  heroBody:
    "C++17とx86アセンブリで書かれた最小限のx86カーネルです。ホストOSなしでハードウェア上またはQEMU上で直接起動します。",
  terminalLabel: "citra - boot.log",
  bootLog: [
    { kind: "prompt", text: BOOT_PROMPT },
    { kind: "ok", text: "citra: マルチブート引き渡し" },
    { kind: "ok", text: "citra: VGAテキストモード 80x25" },
    { kind: "ok", text: "citra: IDT - 256ゲート" },
    { kind: "ok", text: "citra: ヒープアロケータ - 64 KB" },
    { kind: "ok", text: "citra: スケジューラ - 16タスク" },
    { kind: "ok", text: "citra: メモリ内ファイルシステム" },
    { kind: "ok", text: "citra: セキュリティスキャナ起動" },
    { kind: "ready", text: "citra: シェル準備完了 - 14コマンド" },
  ],
  languageLabel: "言語",
  aboutLabel: "01 - 概要",
  aboutHeading: "Citra OSとは？",
  aboutBody1:
    "Citra OSはx86（i686）ハードウェア向けにゼロから構築されたベアメタルオペレーティングシステムです。実際のマシンやQEMU上で、基盤となるOSなしに直接起動します。GRUBからの引き渡しから対話型シェルまで、カーネルのすべてのバイトをC++17とx86アセンブリで手書きしています。",
  aboutBody2:
    "これはAndrew Alielaによるオープンソースの趣味プロジェクトで、オペレーティングシステムの基本概念（割り込み、メモリ管理、マルチタスク、ファイルシステム、セキュリティ）を示すために作られました。すべて数千行の独立したコードに収まります。",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: CONFIG,
  featuresLabel: "02 - 機能",
  featuresHeading: "内部の仕組み",
  featuresBody:
    "すべてのサブシステムをゼロから実装しています。借りたカーネルもレガシーコードもありません。純粋なベアメタル開発です。",
  features: [
    {
      title: "ベアメタル起動",
      description:
        "GRUBによるマルチブート準拠の引き渡し。Citraは最初の命令からマシンの制御を握り、ホストOSは存在しません。",
    },
    {
      title: "ハードウェア抽象化",
      description:
        "VGAテキストモード表示とPS/2キーボードドライバが実際のハードウェアと直接通信し、起動後はBIOS呼び出しを行いません。",
    },
    {
      title: "割り込みシステム",
      description:
        "PICの再マッピングとIRQ処理を備えた完全なIDTが、すべてのハードウェア割り込みをカーネルへルーティングします。",
    },
    {
      title: "メモリ管理",
      description:
        "独自の64 KBヒープアロケータが、明示的な割り当てと解放でカーネルメモリを管理します。",
    },
    {
      title: "マルチタスク",
      description:
        "協調型スケジューラが完全なコンテキスト切り替えで最大16個の同時タスクを扱います。",
    },
    {
      title: "ファイルシステム",
      description:
        "inodeベースのメモリ内ファイルシステムが、ディスクドライバなしで階層的なストレージを提供します。",
    },
    {
      title: "セキュリティエンジン",
      description:
        "シグネチャベースのスキャナが、実行時に読み込まれた内容を既知の悪意あるパターンと照合します。",
    },
    {
      title: "対話型シェル",
      description:
        "システムを探索するための14コマンドを備えた組み込みシェル。メモリダンプやタスク一覧も含まれます。",
    },
  ],
  specsLabel: "03 - 技術スタック",
  specsHeading: "システム仕様",
  specs: [
    { key: "アーキテクチャ", value: "x86 (i686)" },
    { key: "言語", value: "C++17 + x86アセンブリ" },
    { key: "表示", value: "VGAテキストモード 80x25" },
    { key: "メモリ", value: "独自64 KBヒープ" },
    { key: "タスク", value: "最大16" },
    { key: "コンパイラ", value: "i686-elf-gcc/g++" },
  ],
  ctaLabel: "04 - はじめる",
  ctaHeading: "自分で起動してみる",
  ctaBody:
    "ソースは公開され、ビルドは再現可能です。リポジトリをクローンし、i686-elfツールチェーンでコンパイルしてQEMUで起動するか、ドキュメントに従ってください。",
  ctaPrimary: "GitHubで見る",
  ctaSecondary: "ライブサイトを訪れる",
  footerLeft: "$ citra-os - Andrew Alielaによるオープンソースの趣味OS",
  footerRight: "c++17 · x86 asm · i686",
};

const pt: Dictionary = {
  metaTitle: "Citra OS - Sistema operacional bare-metal",
  metaDescription:
    "Citra OS - Um sistema operacional x86 bare-metal construído do zero em C++ e assembly x86.",
  brand: "Citra OS",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "Um sistema operacional bare-metal construído do zero",
  heroBody:
    "Um kernel x86 minimalista escrito em C++17 e assembly x86. Ele inicializa diretamente no hardware ou no QEMU, sem nenhum sistema operacional host.",
  terminalLabel: "citra - boot.log",
  bootLog: [
    { kind: "prompt", text: BOOT_PROMPT },
    { kind: "ok", text: "citra: entrega multiboot" },
    { kind: "ok", text: "citra: modo texto VGA 80x25" },
    { kind: "ok", text: "citra: idt - 256 portas" },
    { kind: "ok", text: "citra: alocador de heap - 64 KB" },
    { kind: "ok", text: "citra: agendador - 16 tarefas" },
    { kind: "ok", text: "citra: sistema de arquivos em memória" },
    { kind: "ok", text: "citra: scanner de segurança ativado" },
    { kind: "ready", text: "citra: shell pronto - 14 comandos" },
  ],
  languageLabel: "Idioma",
  aboutLabel: "01 - sobre",
  aboutHeading: "O que é o Citra OS?",
  aboutBody1:
    "O Citra OS é um sistema operacional bare-metal para hardware x86 (i686) construído do zero. Ele inicializa diretamente em máquinas reais ou no QEMU, sem nenhum sistema operacional subjacente. Cada byte do kernel, desde a entrega pelo GRUB até o shell interativo, foi escrito à mão em C++17 e assembly x86.",
  aboutBody2:
    "É um projeto de hobby de código aberto de Andrew Aliela, criado para demonstrar os conceitos fundamentais de sistemas operacionais: interrupções, gerenciamento de memória, multitarefa, sistemas de arquivos e segurança. Tudo isso cabe em alguns milhares de linhas de código autônomo.",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: CONFIG,
  featuresLabel: "02 - recursos",
  featuresHeading: "O que há sob o capô",
  featuresBody:
    "Cada subsistema foi implementado do zero. Nenhum kernel emprestado, nenhum código legado. Apenas engenharia bare-metal.",
  features: [
    {
      title: "Inicialização bare-metal",
      description:
        "Entrega compatível com multiboot via GRUB. O Citra assume o controle da máquina desde a primeira instrução, sem sistema operacional host.",
    },
    {
      title: "Camada de abstração de hardware",
      description:
        "A exibição em modo texto VGA e os drivers de teclado PS/2 falam diretamente com o hardware real, sem chamadas de BIOS após a inicialização.",
    },
    {
      title: "Sistema de interrupções",
      description:
        "Uma IDT completa com remapeamento do PIC e tratamento de IRQ encaminha cada interrupção de hardware pelo kernel.",
    },
    {
      title: "Gerenciamento de memória",
      description:
        "Um alocador de heap personalizado de 64 KB gerencia a memória do kernel com alocação e liberação explícitas.",
    },
    {
      title: "Multitarefa",
      description:
        "Um agendador cooperativo lida com até 16 tarefas simultâneas com troca de contexto completa.",
    },
    {
      title: "Sistema de arquivos",
      description:
        "Um sistema de arquivos em memória baseado em inodes oferece armazenamento hierárquico sem driver de disco.",
    },
    {
      title: "Motor de segurança",
      description:
        "Um scanner baseado em assinaturas inspeciona o conteúdo carregado em busca de padrões maliciosos conhecidos em tempo de execução.",
    },
    {
      title: "Shell interativo",
      description:
        "Um shell embutido com 14 comandos para explorar o sistema, incluindo despejos de memória e listagem de tarefas.",
    },
  ],
  specsLabel: "03 - stack tecnológica",
  specsHeading: "Especificações do sistema",
  specs: [
    { key: "Arquitetura", value: "x86 (i686)" },
    { key: "Linguagem", value: "C++17 + assembly x86" },
    { key: "Exibição", value: "Modo texto VGA 80x25" },
    { key: "Memória", value: "Heap personalizado de 64 KB" },
    { key: "Tarefas", value: "Máx. 16" },
    { key: "Compilador", value: "i686-elf-gcc/g++" },
  ],
  ctaLabel: "04 - comece agora",
  ctaHeading: "Inicialize você mesmo",
  ctaBody:
    "O código-fonte é aberto e a compilação é reproduzível. Clone o repositório, compile com a toolchain i686-elf e inicialize no QEMU ou siga a documentação.",
  ctaPrimary: "Ver no GitHub",
  ctaSecondary: "Visitar o site ao vivo",
  footerLeft: "$ citra-os - OS hobby de código aberto por Andrew Aliela",
  footerRight: "c++17 · x86 asm · i686",
};

export const dictionaries: Record<Locale, Dictionary> = {
  en: en,
  sw: sw,
  fr: fr,
  es: es,
  de: de,
  ja: ja,
  pt: pt,
};

export function dictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
