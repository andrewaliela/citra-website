import type { Locale } from "./i18n";

export type BootLine = { kind: "prompt" | "ok" | "ready"; text: string };
export type Feature = { title: string; description: string };
export type Spec = { key: string; value: string };

export type Dictionary = {
  metaTitle: string;
  metaDescription: string;
  brand: string;
  navSource: string;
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
  scannerLabel: string;
  scannerHeading: string;
  scannerBody: string;
  scannerPoints: string[];
  evidenceLabel: string;
  evidenceHeading: string;
  evidenceBody: string;
  evidenceCaption: string;
  evidenceNote: string;
  limitsLabel: string;
  limitsHeading: string;
  limitsBody: string;
  limits: string[];
  roadmapLabel: string;
  roadmapHeading: string;
  roadmapBody: string;
  roadmap: string[];
  releaseLabel: string;
  releaseHeading: string;
  releaseBody: string;
  releaseTagLabel: string;
  releaseCommitLabel: string;
  releaseLink: string;
  ctaLabel: string;
  ctaHeading: string;
  ctaBody: string;
  ctaPrimary: string;
  ctaSecondary: string;
  footerLeft: string;
  footerRight: string;
  disclaimer: string;
};

/**
 * The `config` block and the serial boot log are literal machine output, so
 * they are identical in every locale. All editorial copy is translated.
 */
const CONFIG = `[kernel]
name        = citra-os
arch        = i686
lang        = c++17 + x86 asm
boot        = multiboot (grub)
gdt         = flat 3-entry (null, ring-0 code, ring-0 data)
idt         = 34 gates (0-31 exceptions, 32 timer, 33 keyboard)
display     = vga text 80x25
heap        = 64 kb
tasks       = 16 callbacks (no context switch)
fs          = flat in-memory
security    = byte-pattern scanner
shell       = 15 commands
license     = mit`;

const BOOT_PROMPT = "$ qemu-system-i386 -cdrom build/citra.iso";

const BOOT_LOG: BootLine[] = [
  { kind: "prompt", text: BOOT_PROMPT },
  { kind: "ok", text: "[CitraOS] Kernel starting..." },
  { kind: "ok", text: "[CitraOS] GDT: flat 3-entry table loaded (0x08 code, 0x10 data)" },
  { kind: "ok", text: "[CitraOS] IDT: 34 gates installed (0-31 exceptions, 32 timer, 33 keyboard)" },
  { kind: "ok", text: "[CitraOS] Created default signature database" },
  { kind: "ok", text: "[CitraOS] Boot complete!" },
  { kind: "ready", text: "[CitraOS] shell ready" },
];

const en: Dictionary = {
  metaTitle: "CitraOS - Minimal i686 Kernel and Shell",
  metaDescription:
    "CitraOS is an independent systems engineering project: a minimal freestanding x86 kernel and shell in C++17 and NASM. Source, limits and build instructions are published.",
  brand: "CitraOS",
  navSource: "source",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "A minimal freestanding x86 kernel and shell",
  heroBody:
    "An independent systems engineering project: an i686 kernel written in C++17 and NASM assembly. It boots from a GRUB Multiboot image under QEMU, with no host operating system underneath. BIOS hardware is a target, not a verified path.",
  terminalLabel: "qemu - serial log",
  bootLog: BOOT_LOG,
  languageLabel: "Language",
  aboutLabel: "01 - about",
  aboutHeading: "What is CitraOS?",
  aboutBody1:
    "CitraOS is an independent systems engineering project: a minimal freestanding operating-system prototype for x86 (i686). It boots from a GRUB Multiboot image under QEMU. BIOS hardware is the intended target but remains unverified. The kernel is written in C++17 and NASM assembly and exposes a text shell over a small set of kernel facilities.",
  aboutBody2:
    "The kernel, boot handoff, heap allocator, callback task registry, in-memory filesystem and shell are original work built on GRUB/Multiboot and a standard i686-elf cross-compiler toolchain. It is a research prototype, not a general-purpose OS or a security product.",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: CONFIG,
  featuresLabel: "02 - features",
  featuresHeading: "What is implemented",
  featuresBody:
    "The kernel, boot handoff, allocator, callback registry, filesystem and shell are original work. The build stands on GRUB/Multiboot for boot and a standard i686-elf cross-compiler toolchain, NASM and CMake. Nothing here is a claim of production readiness.",
  features: [
    {
      title: "Bare-metal entry",
      description:
        "GRUB Multiboot handoff. boot.asm loads a flat 3-entry GDT (null, ring-0 code, ring-0 data), sets up the stack and calls kernel_main.",
    },
    {
      title: "Interrupts",
      description:
        "Gates for CPU exceptions 0-31, the 100 Hz PIT (32) and the keyboard (33), with a panic screen and halt. Entries 34-255 are not present.",
    },
    {
      title: "Keyboard and display",
      description:
        "PS/2 scan-code set 1 translated on IRQ 1, and direct 80x25 VGA text output with 16 colours.",
    },
    {
      title: "Heap allocator",
      description:
        "A 64 KB bitmap allocator: 1,024 fixed 64-byte blocks with explicit allocate and free.",
    },
    {
      title: "Callback tasks",
      description:
        "A registry of 16 callbacks. A callback runs to completion when the shell dispatches it; there are no per-task stacks, context switches, preemption or priority.",
    },
    {
      title: "In-memory filesystem",
      description:
        "A flat table of 64 files, 32-character names and 4 KB each. No directories, no disk driver, no persistence.",
    },
    {
      title: "Signature scanner",
      description:
        "Matches hex byte patterns against file contents and quarantines by renaming. Pattern matching only; no isolation.",
    },
    {
      title: "Interactive shell",
      description:
        "15 built-in commands for memory, tasks, files, the scanner and reboot.",
    },
  ],
  specsLabel: "03 - tech stack",
  specsHeading: "System specifications",
  specs: [
    { key: "Architecture", value: "x86 (i686)" },
    { key: "Language", value: "C++17 + NASM assembly" },
    { key: "Display", value: "VGA text mode 80x25" },
    { key: "Memory", value: "64 KB heap" },
    { key: "Tasks", value: "16 callbacks (no context switch)" },
    { key: "Filesystem", value: "Flat, in-memory" },
    { key: "Shell", value: "15 commands" },
    { key: "Source", value: "3,166 lines / 29 files" },
    { key: "License", value: "MIT" },
  ],
  scannerLabel: "04 - scanner scope",
  scannerHeading: "What the signature scanner does",
  scannerBody:
    "It is a byte-pattern matcher inside the kernel, not a security boundary. It reads files from the in-memory filesystem, searches for hex byte patterns loaded from a plain-text signature file, and reports the first match with a severity. Quarantine renames the file in the same table; monitor is a registered callback that re-scans when the shell dispatches it.",
  scannerPoints: [
    "Scans: file contents in the in-memory filesystem, in 4,096-byte buffers.",
    "Signatures: Name|HexPattern|Severity lines from signatures.db, four examples by default.",
    "Reports: first matching signature, offset and severity (LOW to CRITICAL).",
    "Not provided: isolation, privilege separation, sandboxing, memory protection or a durable audit log.",
  ],
  evidenceLabel: "05 - evidence",
  evidenceHeading: "Verified in QEMU",
  evidenceBody:
    "Real serial output from a build of this tree on 2026-12-09, using TCG with no KVM. The shell renders on the VGA console; only kernel diagnostics go to COM1.",
  evidenceCaption:
    "Build artifacts: citra.bin 44,040 bytes; citra.iso 5,111,808 bytes.",
  evidenceNote:
    "No photo, serial capture or boot log from physical hardware exists in the repository. The USB write procedure is documented there; hardware boot remains unverified. The full transcript and build steps are in the repository README.",
  limitsLabel: "06 - limits",
  limitsHeading: "Known limitations",
  limitsBody:
    "These limits are real and deliberate. CitraOS is a prototype, not a finished system.",
  limits: [
    "Callback task registry: at most 16 callbacks run to completion when the shell dispatches them; no per-task stacks, context switch, preemption or priority.",
    "No memory protection: no paging, user mode or syscall boundary; everything runs in ring 0.",
    "Flat in-memory filesystem: 64 files, 4 KB each; data is lost on reboot.",
    "64 KB heap: 1,024 fixed 64-byte blocks.",
    "Single core, text mode only, no networking.",
    "The scanner is pattern matching only, with four example signatures.",
    "Host tests cover the heap allocator and in-memory filesystem; a QEMU smoke test checks that the kernel reaches the shell.",
    "No recorded hardware validation.",
  ],
  roadmapLabel: "07 - roadmap",
  roadmapHeading: "Roadmap",
  roadmapBody: "Ordered by usefulness, not promised dates.",
  roadmap: [
    "Per-task stacks and a real cooperative context switch.",
    "Paging, a user-mode address space and a syscall entry path.",
    "Preemptive scheduling driven by the PIT.",
    "An ATA PIO driver and a persistent on-disk filesystem.",
    "Recorded hardware validation on a named machine.",
    "A serial-backed shell mode for headless use.",
  ],
  releaseLabel: "08 - release",
  releaseHeading: "v0.1.1",
  releaseBody:
    "A source release cut from main after the 2026-12-09 accuracy pass. The tag points at commit df7a66d. QEMU is the only recorded boot environment.",
  releaseTagLabel: "tag",
  releaseCommitLabel: "commit",
  releaseLink: "Read the source at this tag",
  ctaLabel: "09 - source",
  ctaHeading: "Read the source",
  ctaBody:
    "The public repository contains the full kernel, exact build and QEMU instructions, host and boot test evidence, limitations and roadmap. The shell command reference is in the README.",
  ctaPrimary: "View the repository",
  ctaSecondary: "Shell command reference",
  footerLeft: "$ citra-os - independent systems engineering project by Andrew Aliela",
  footerRight: "MIT · c++17 · x86 asm · i686",
  disclaimer:
    "Not affiliated with the Citra emulator. The similar name is coincidental.",
};

const sw: Dictionary = {
  metaTitle: "CitraOS - Kiini na Ganda Dogo la i686",
  metaDescription:
    "CitraOS ni mradi huru wa uhandisi wa mifumo: kiini na ganda dogo vya x86 kwa C++17 na NASM. Chanzo, mipaka na maelekezo ya ujenzi vimechapishwa.",
  brand: "CitraOS",
  navSource: "chanzo",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "Kiini na ganda dogo vya x86 visivyotegemea mfumo mwingine",
  heroBody:
    "Mradi huru wa uhandisi wa mifumo: kiini cha i686 kilichoandikwa kwa C++17 na lugha ya mashine ya NASM. Huanza kutoka picha ya GRUB Multiboot chini ya QEMU, bila mfumo mwingine wa uendeshaji chini yake. Maunzi ya BIOS ni lengo, si njia iliyothibitishwa.",
  terminalLabel: "qemu - kumbukumbu ya serial",
  bootLog: BOOT_LOG,
  languageLabel: "Lugha",
  aboutLabel: "01 - kuhusu",
  aboutHeading: "CitraOS ni nini?",
  aboutBody1:
    "CitraOS ni mradi huru wa uhandisi wa mifumo: mfano mdogo wa mfumo wa uendeshaji wa x86 (i686) usiotegemea mfumo mwingine. Huanza kutoka picha ya GRUB Multiboot chini ya QEMU. Maunzi ya BIOS ni lengo lakini hayajathibitishwa. Kiini kimeandikwa kwa C++17 na lugha ya mashine ya NASM na hutoa ganda la maandishi juu ya huduma chache za kiini.",
  aboutBody2:
    "Kiini, mkabidhiano wa kuanzisha, kitenga cha kumbukumbu, rejista ya kazi za mwitikio, mfumo wa faili kwenye kumbukumbu na ganda ni kazi ya awali iliyojengwa juu ya GRUB/Multiboot na zana ya kawaida ya kikusanyaji cha i686-elf. Ni mfano wa utafiti, si mfumo wa matumizi ya jumla wala bidhaa ya usalama.",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: CONFIG,
  featuresLabel: "02 - vipengele",
  featuresHeading: "Kilichotekelezwa",
  featuresBody:
    "Kiini, mkabidhiano wa kuanzisha, kitenga, rejista ya mwitikio, mfumo wa faili na ganda ni kazi ya awali. Ujenzi unategemea GRUB/Multiboot kwa kuanzisha na zana ya kawaida ya i686-elf, NASM na CMake. Hakuna dai la utayari wa uzalishaji hapa.",
  features: [
    {
      title: "Kuingia bila mfumo mwingine",
      description:
        "Mkabidhiano wa GRUB Multiboot. boot.asm hupakia GDT tambarare ya deskripta tatu (null, msimbo wa ring 0, data ya ring 0), huandaa rafu na kuita kernel_main.",
    },
    {
      title: "Kukatiza",
      description:
        "Milango ya hitilafu za CPU 0-31, PIT ya 100 Hz (32) na kibodi (33), pamoja na skrini ya hofu na kusimamisha. Milango 34-255 haipo.",
    },
    {
      title: "Kibodi na onyesho",
      description:
        "Msimbo wa skana wa PS/2 seti 1 unaotafsiriwa kwenye IRQ 1, na onyesho la maandishi la VGA 80x25 lenye rangi 16.",
    },
    {
      title: "Kitenga cha kumbukumbu",
      description:
        "Kitenga cha bitmap cha KB 64: vitalu 1,024 visivyobadilika vya baiti 64 na ugawaji na uachishaji wazi.",
    },
    {
      title: "Kazi za mwitikio",
      description:
        "Rejista ya kazi 16. Kazi hukimbia hadi mwisho ganda linapoituma; hakuna rafu za kila kazi, ubadilishaji wa muktadha, ukiritimba wala kipaumbele.",
    },
    {
      title: "Mfumo wa faili kwenye kumbukumbu",
      description:
        "Jedwali tambarare la faili 64, majina ya herufi 32 na KB 4 kila moja. Hakuna folda, kiendeshi cha diski wala uhifadhi wa kudumu.",
    },
    {
      title: "Skana ya saini",
      description:
        "Hulinganisha mifumo ya baiti za hex na maudhui ya faili na kuweka karantini kwa kubadilisha jina. Ulinganisho wa mifumo tu; hakuna kutenganisha.",
    },
    {
      title: "Ganda la kuingiliana",
      description:
        "Amri 15 zilizojengwa ndani kwa kumbukumbu, kazi, faili, skana na kuwasha upya.",
    },
  ],
  specsLabel: "03 - teknolojia",
  specsHeading: "Vipimo vya mfumo",
  specs: [
    { key: "Usanifu", value: "x86 (i686)" },
    { key: "Lugha", value: "C++17 + lugha ya mashine ya NASM" },
    { key: "Onyesho", value: "Hali ya maandishi ya VGA 80x25" },
    { key: "Kumbukumbu", value: "Kitenga cha KB 64" },
    { key: "Kazi", value: "16 za mwitikio (hakuna ubadilishaji wa muktadha)" },
    { key: "Mfumo wa faili", value: "Tambarare, kwenye kumbukumbu" },
    { key: "Ganda", value: "Amri 15" },
    { key: "Chanzo", value: "Mistari 3,177 / faili 29" },
    { key: "Leseni", value: "MIT" },
  ],
  scannerLabel: "04 - wigo wa skana",
  scannerHeading: "Skana ya saini hufanya nini",
  scannerBody:
    "Ni kilinganishi cha mifumo ya baiti ndani ya kiini, si mpaka wa usalama. Husoma faili kutoka mfumo wa faili wa kumbukumbu, hutafuta mifumo ya baiti za hex iliyopakiwa kutoka faili ya saini ya maandishi, na huripoti ulinganifu wa kwanza pamoja na kiwango. Karantini hubadilisha jina la faili katika jedwali lilelile; monitor ni kazi ya mwitikio iliyosajiliwa inayoskena tena ganda linapoituma.",
  scannerPoints: [
    "Huskena: maudhui ya faili kwenye mfumo wa kumbukumbu, katika bafa za baiti 4,096.",
    "Saini: mistari ya Name|HexPattern|Severity kutoka signatures.db, mifano minne kwa chaguo-msingi.",
    "Huripoti: saini ya kwanza inayolingana, nafasi na kiwango (LOW hadi CRITICAL).",
    "Haikutolewa: kutenganisha, kutenganisha mapendeleo, sandbox, ulinzi wa kumbukumbu au kumbukumbu ya ukaguzi ya kudumu.",
  ],
  evidenceLabel: "05 - ushahidi",
  evidenceHeading: "Imethibitishwa katika QEMU",
  evidenceBody:
    "Matokeo halisi ya serial kutoka ujenzi wa mti huu tarehe 2026-12-09, kwa TCG bila KVM. Ganda huonekana kwenye konsoli ya VGA; ni uchunguzi wa kiini pekee unaoenda COM1.",
  evidenceCaption:
    "Matokeo ya ujenzi: citra.bin baiti 44,040; citra.iso baiti 5,111,808.",
  evidenceNote:
    "Hakuna picha, kumbukumbu ya serial au kumbukumbu ya kuanzisha kutoka maunzi halisi katika hazina. Utaratibu wa kuandika USB umeandikwa humo; kuanzisha kwenye maunzi hakuthibitishwa. Kumbukumbu kamili na hatua za ujenzi ziko kwenye README ya hazina.",
  limitsLabel: "06 - mipaka",
  limitsHeading: "Mipaka inayojulikana",
  limitsBody:
    "Mipaka hii ni halisi na ya kukusudia. CitraOS ni mfano, si mfumo kamili.",
  limits: [
    "Rejista ya kazi za mwitikio: kazi 16 za juu hukimbia hadi mwisho ganda linapozituma; hakuna rafu za kila kazi, ubadilishaji wa muktadha, ukiritimba wala kipaumbele.",
    "Hakuna ulinzi wa kumbukumbu: hakuna paging, hali ya mtumiaji wala mpaka wa syscall; kila kitu hukimbia katika ring 0.",
    "Mfumo wa faili tambarare wa kumbukumbu: faili 64, KB 4 kila moja; data hupotea baada ya kuwasha upya.",
    "Kitenga cha KB 64: vitalu 1,024 visivyobadilika vya baiti 64.",
    "Msingi mmoja, hali ya maandishi pekee, hakuna mtandao.",
    "Skana ni ulinganisho wa mifumo pekee, na saini nne za mfano.",
    "Majaribio ya mwenyeji hufunika kitenga na mfumo wa faili; jaribio la moshi la QEMU hukagua kuwa kiini kinafika kwenye ganda.",
    "Hakuna uthibitisho wa maunzi uliorekodiwa.",
  ],
  roadmapLabel: "07 - mpango",
  roadmapHeading: "Mpango wa maendeleo",
  roadmapBody: "Umepangwa kwa manufaa, si tarehe zilizoahidiwa.",
  roadmap: [
    "Rafu za kila kazi na ubadilishaji halisi wa muktadha wa ushirikiano.",
    "Paging, nafasi ya anwani ya mtumiaji na njia ya kuingia ya syscall.",
    "Ratibu wa kukaribisha unaoendeshwa na PIT.",
    "Kiendeshi cha ATA PIO na mfumo wa faili wa kudumu kwenye diski.",
    "Uthibitisho wa maunzi uliorekodiwa kwenye mashine iliyotajwa.",
    "Hali ya ganda inayotumia serial kwa matumizi bila kichwa.",
  ],
  releaseLabel: "08 - toleo",
  releaseHeading: "v0.1.1",
  releaseBody:
    "Toleo la chanzo lililotolewa kutoka main baada ya marekebisho ya usahihi ya 2026-12-09. Lebo inaelekeza kwenye commit df7a66d. QEMU ndiyo mazingira pekee ya kuwasha yaliyorekodiwa.",
  releaseTagLabel: "lebo",
  releaseCommitLabel: "commit",
  releaseLink: "Soma chanzo kwenye lebo hii",
  ctaLabel: "09 - chanzo",
  ctaHeading: "Soma chanzo",
  ctaBody:
    "Hazina ya umma ina kiini kamili, maelekezo halisi ya ujenzi na QEMU, ushahidi wa majaribio ya mwenyeji na ya kuanzisha, mipaka na mpango. Marejeleo ya amri za ganda yako kwenye README.",
  ctaPrimary: "Tazama hazina",
  ctaSecondary: "Marejeleo ya amri za ganda",
  footerLeft: "$ citra-os - mradi huru wa uhandisi wa mifumo na Andrew Aliela",
  footerRight: "MIT · c++17 · x86 asm · i686",
  disclaimer:
    "Hauhusiani na emulator ya Citra. Kufanana kwa jina ni bahati mbaya.",
};

const fr: Dictionary = {
  metaTitle: "CitraOS - Noyau et shell i686 minimalistes",
  metaDescription:
    "CitraOS est un projet indépendant d'ingénierie système : un noyau et un shell x86 minimalistes en C++17 et NASM. Source, limites et instructions de compilation publiées.",
  brand: "CitraOS",
  navSource: "source",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "Un noyau et un shell x86 minimalistes, sans système hôte",
  heroBody:
    "Un projet indépendant d'ingénierie système : un noyau i686 écrit en C++17 et en assembleur NASM. Il démarre depuis une image GRUB Multiboot sous QEMU, sans système d'exploitation hôte en dessous. Le matériel BIOS est une cible, pas un chemin vérifié.",
  terminalLabel: "qemu - journal série",
  bootLog: BOOT_LOG,
  languageLabel: "Langue",
  aboutLabel: "01 - à propos",
  aboutHeading: "Qu'est-ce que CitraOS ?",
  aboutBody1:
    "CitraOS est un projet indépendant d'ingénierie système : un prototype minimal de système d'exploitation pour x86 (i686). Il démarre depuis une image GRUB Multiboot sous QEMU. Le matériel BIOS est la cible mais reste non vérifié. Le noyau est écrit en C++17 et en assembleur NASM et expose un shell texte au-dessus d'un petit ensemble de services noyau.",
  aboutBody2:
    "Le noyau, le transfert de démarrage, l'allocateur de tas, le registre de tâches de rappel, le système de fichiers en mémoire et le shell sont un travail original construit sur GRUB/Multiboot et une chaîne de compilation croisée i686-elf standard. C'est un prototype de recherche, pas un OS généraliste ni un produit de sécurité.",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: CONFIG,
  featuresLabel: "02 - fonctionnalités",
  featuresHeading: "Ce qui est implémenté",
  featuresBody:
    "Le noyau, le transfert de démarrage, l'allocateur, le registre de rappels, le système de fichiers et le shell sont un travail original. La compilation repose sur GRUB/Multiboot pour le démarrage et sur une chaîne i686-elf standard, NASM et CMake. Rien ici ne prétend à une maturité de production.",
  features: [
    {
      title: "Entrée bare-metal",
      description:
        "Transfert GRUB Multiboot. boot.asm charge une GDT plate à trois descripteurs (nul, code ring 0, données ring 0), prépare la pile et appelle kernel_main.",
    },
    {
      title: "Interruptions",
      description:
        "Des portes pour les exceptions CPU 0-31, le PIT à 100 Hz (32) et le clavier (33), avec un écran de panique et un arrêt. Les portes 34-255 ne sont pas présentes.",
    },
    {
      title: "Clavier et affichage",
      description:
        "Le jeu de codes PS/2 1 traduit sur IRQ 1, et une sortie texte VGA 80x25 directe en 16 couleurs.",
    },
    {
      title: "Allocateur de tas",
      description:
        "Un allocateur bitmap de 64 Ko : 1 024 blocs fixes de 64 octets avec allocation et libération explicites.",
    },
    {
      title: "Tâches de rappel",
      description:
        "Un registre de 16 rappels. Un rappel s'exécute jusqu'au bout lorsque le shell le distribue ; ni pile par tâche, ni changement de contexte, ni préemption, ni priorité.",
    },
    {
      title: "Système de fichiers en mémoire",
      description:
        "Une table plate de 64 fichiers, noms de 32 caractères et 4 Ko chacun. Pas de répertoires, pas de pilote disque, pas de persistance.",
    },
    {
      title: "Analyseur de signatures",
      description:
        "Compare des motifs d'octets hexadécimaux au contenu des fichiers et met en quarantaine en renommant. Correspondance de motifs seulement ; aucune isolation.",
    },
    {
      title: "Shell interactif",
      description:
        "15 commandes intégrées pour la mémoire, les tâches, les fichiers, l'analyseur et le redémarrage.",
    },
  ],
  specsLabel: "03 - pile technique",
  specsHeading: "Spécifications du système",
  specs: [
    { key: "Architecture", value: "x86 (i686)" },
    { key: "Langage", value: "C++17 + assembleur NASM" },
    { key: "Affichage", value: "Mode texte VGA 80x25" },
    { key: "Mémoire", value: "Tas de 64 Ko" },
    { key: "Tâches", value: "16 rappels (sans changement de contexte)" },
    { key: "Système de fichiers", value: "Plat, en mémoire" },
    { key: "Shell", value: "15 commandes" },
    { key: "Source", value: "3 166 lignes / 29 fichiers" },
    { key: "Licence", value: "MIT" },
  ],
  scannerLabel: "04 - portée de l'analyseur",
  scannerHeading: "Ce que fait l'analyseur de signatures",
  scannerBody:
    "C'est un comparateur de motifs d'octets dans le noyau, pas une frontière de sécurité. Il lit les fichiers du système en mémoire, cherche des motifs d'octets hexadécimaux chargés depuis un fichier de signatures texte, et signale la première correspondance avec une sévérité. La quarantaine renomme le fichier dans la même table ; le moniteur est un rappel enregistré qui réanalyse lorsque le shell le distribue.",
  scannerPoints: [
    "Analyse : le contenu des fichiers du système en mémoire, par tampons de 4 096 octets.",
    "Signatures : lignes Name|HexPattern|Severity de signatures.db, quatre exemples par défaut.",
    "Signale : la première signature correspondante, son décalage et sa sévérité (LOW à CRITICAL).",
    "Non fourni : isolation, séparation des privilèges, bac à sable, protection mémoire ou journal d'audit durable.",
  ],
  evidenceLabel: "05 - preuves",
  evidenceHeading: "Vérifié dans QEMU",
  evidenceBody:
    "Sortie série réelle d'une compilation de cet arbre le 2026-12-09, avec TCG sans KVM. Le shell s'affiche sur la console VGA ; seuls les diagnostics du noyau passent par COM1.",
  evidenceCaption:
    "Artefacts : citra.bin 44 040 octets ; citra.iso 5 111 808 octets.",
  evidenceNote:
    "Aucune photo, capture série ou journal de démarrage matériel n'existe dans le dépôt. La procédure d'écriture USB y est documentée ; le démarrage matériel reste non vérifié. La transcription complète et les étapes de compilation sont dans le README du dépôt.",
  limitsLabel: "06 - limites",
  limitsHeading: "Limites connues",
  limitsBody:
    "Ces limites sont réelles et assumées. CitraOS est un prototype, pas un système fini.",
  limits: [
    "Registre de tâches de rappel : au plus 16 rappels s'exécutent jusqu'au bout lorsque le shell les distribue ; ni pile par tâche, ni changement de contexte, ni préemption, ni priorité.",
    "Aucune protection mémoire : ni pagination, ni mode utilisateur, ni frontière syscall ; tout tourne en ring 0.",
    "Système de fichiers plat en mémoire : 64 fichiers de 4 Ko ; données perdues au redémarrage.",
    "Tas de 64 Ko : 1 024 blocs fixes de 64 octets.",
    "Un seul cœur, mode texte uniquement, aucun réseau.",
    "L'analyseur ne fait que de la correspondance de motifs, avec quatre signatures d'exemple.",
    "Les tests hôtes couvrent l'allocateur et le système de fichiers ; un test de fumée QEMU vérifie que le noyau atteint le shell.",
    "Aucune validation matérielle enregistrée.",
  ],
  roadmapLabel: "07 - feuille de route",
  roadmapHeading: "Feuille de route",
  roadmapBody: "Classée par utilité, sans dates promises.",
  roadmap: [
    "Des piles par tâche et un vrai changement de contexte coopératif.",
    "Pagination, espace d'adressage utilisateur et chemin d'entrée syscall.",
    "Ordonnancement préemptif piloté par le PIT.",
    "Un pilote ATA PIO et un système de fichiers persistant sur disque.",
    "Une validation matérielle enregistrée sur une machine nommée.",
    "Un mode shell sur série pour un usage sans écran.",
  ],
  releaseLabel: "08 - version",
  releaseHeading: "v0.1.1",
  releaseBody:
    "Version source coupée depuis main après la passe d’exactitude du 2026-12-09. L’étiquette pointe sur le commit df7a66d. QEMU est le seul environnement de démarrage enregistré.",
  releaseTagLabel: "étiquette",
  releaseCommitLabel: "commit",
  releaseLink: "Lire la source à cette étiquette",
  ctaLabel: "09 - version",
  ctaHeading: "Lire le source",
  ctaBody:
    "Le dépôt public contient le noyau complet, les instructions exactes de compilation et QEMU, les preuves des tests hôtes et de démarrage, les limites et la feuille de route. La référence des commandes du shell est dans le README.",
  ctaPrimary: "Voir le dépôt",
  ctaSecondary: "Référence des commandes",
  footerLeft: "$ citra-os - projet indépendant d'ingénierie système par Andrew Aliela",
  footerRight: "MIT · c++17 · x86 asm · i686",
  disclaimer:
    "Non affilié à l'émulateur Citra. La ressemblance des noms est fortuite.",
};

const es: Dictionary = {
  metaTitle: "CitraOS - Núcleo y shell i686 minimalistas",
  metaDescription:
    "CitraOS es un proyecto independiente de ingeniería de sistemas: un núcleo y un shell x86 minimalistas en C++17 y NASM. Código, límites e instrucciones de compilación publicados.",
  brand: "CitraOS",
  navSource: "código",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "Un núcleo y un shell x86 minimalistas, sin sistema anfitrión",
  heroBody:
    "Un proyecto independiente de ingeniería de sistemas: un núcleo i686 escrito en C++17 y ensamblador NASM. Arranca desde una imagen GRUB Multiboot bajo QEMU, sin sistema operativo anfitrión debajo. El hardware BIOS es un objetivo, no una ruta verificada.",
  terminalLabel: "qemu - registro serie",
  bootLog: BOOT_LOG,
  languageLabel: "Idioma",
  aboutLabel: "01 - acerca de",
  aboutHeading: "¿Qué es CitraOS?",
  aboutBody1:
    "CitraOS es un proyecto independiente de ingeniería de sistemas: un prototipo mínimo de sistema operativo para x86 (i686). Arranca desde una imagen GRUB Multiboot bajo QEMU. El hardware BIOS es el objetivo, pero sigue sin verificar. El núcleo está escrito en C++17 y ensamblador NASM y expone un shell de texto sobre un pequeño conjunto de servicios del núcleo.",
  aboutBody2:
    "El núcleo, la entrega de arranque, el asignador de montón, el registro de tareas de callback, el sistema de archivos en memoria y el shell son trabajo original construido sobre GRUB/Multiboot y una cadena de compilación cruzada i686-elf estándar. Es un prototipo de investigación, no un SO de propósito general ni un producto de seguridad.",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: CONFIG,
  featuresLabel: "02 - características",
  featuresHeading: "Lo que está implementado",
  featuresBody:
    "El núcleo, la entrega de arranque, el asignador, el registro de callbacks, el sistema de archivos y el shell son trabajo original. La compilación se apoya en GRUB/Multiboot para el arranque y en una cadena i686-elf estándar, NASM y CMake. Nada aquí afirma madurez de producción.",
  features: [
    {
      title: "Entrada bare-metal",
      description:
        "Entrega GRUB Multiboot. boot.asm carga una GDT plana de tres descriptores (nulo, código ring 0, datos ring 0), prepara la pila y llama a kernel_main.",
    },
    {
      title: "Interrupciones",
      description:
        "Puertas para las excepciones de CPU 0-31, el PIT a 100 Hz (32) y el teclado (33), con pantalla de pánico y parada. Las puertas 34-255 no están presentes.",
    },
    {
      title: "Teclado y pantalla",
      description:
        "El conjunto de códigos PS/2 1 traducido en IRQ 1, y salida de texto VGA 80x25 directa en 16 colores.",
    },
    {
      title: "Asignador de montón",
      description:
        "Un asignador de mapa de bits de 64 KB: 1.024 bloques fijos de 64 bytes con reserva y liberación explícitas.",
    },
    {
      title: "Tareas de callback",
      description:
        "Un registro de 16 callbacks. Un callback se ejecuta hasta el final cuando el shell lo despacha; sin pilas por tarea, cambio de contexto, apropiación ni prioridad.",
    },
    {
      title: "Sistema de archivos en memoria",
      description:
        "Una tabla plana de 64 archivos, nombres de 32 caracteres y 4 KB cada uno. Sin directorios, sin controlador de disco, sin persistencia.",
    },
    {
      title: "Escáner de firmas",
      description:
        "Compara patrones de bytes hexadecimales con el contenido de los archivos y pone en cuarentena renombrando. Solo coincidencia de patrones; sin aislamiento.",
    },
    {
      title: "Shell interactivo",
      description:
        "15 comandos integrados para memoria, tareas, archivos, el escáner y reinicio.",
    },
  ],
  specsLabel: "03 - pila tecnológica",
  specsHeading: "Especificaciones del sistema",
  specs: [
    { key: "Arquitectura", value: "x86 (i686)" },
    { key: "Lenguaje", value: "C++17 + ensamblador NASM" },
    { key: "Pantalla", value: "Modo texto VGA 80x25" },
    { key: "Memoria", value: "Montón de 64 KB" },
    { key: "Tareas", value: "16 callbacks (sin cambio de contexto)" },
    { key: "Sistema de archivos", value: "Plano, en memoria" },
    { key: "Shell", value: "15 comandos" },
    { key: "Código", value: "3.166 líneas / 29 archivos" },
    { key: "Licencia", value: "MIT" },
  ],
  scannerLabel: "04 - alcance del escáner",
  scannerHeading: "Qué hace el escáner de firmas",
  scannerBody:
    "Es un comparador de patrones de bytes dentro del núcleo, no una frontera de seguridad. Lee archivos del sistema en memoria, busca patrones de bytes hexadecimales cargados desde un archivo de firmas de texto y reporta la primera coincidencia con una severidad. La cuarentena renombra el archivo en la misma tabla; el monitor es un callback registrado que vuelve a escanear cuando el shell lo despacha.",
  scannerPoints: [
    "Escanea: el contenido de los archivos del sistema en memoria, en búferes de 4.096 bytes.",
    "Firmas: líneas Name|HexPattern|Severity de signatures.db, cuatro ejemplos por defecto.",
    "Reporta: la primera firma coincidente, su desplazamiento y su severidad (LOW a CRITICAL).",
    "No incluye: aislamiento, separación de privilegios, sandbox, protección de memoria ni registro de auditoría duradero.",
  ],
  evidenceLabel: "05 - evidencia",
  evidenceHeading: "Verificado en QEMU",
  evidenceBody:
    "Salida serie real de una compilación de este árbol el 2026-12-09, con TCG sin KVM. El shell se muestra en la consola VGA; solo los diagnósticos del núcleo van a COM1.",
  evidenceCaption:
    "Artefactos: citra.bin 44.040 bytes; citra.iso 5.111.808 bytes.",
  evidenceNote:
    "No existe en el repositorio ninguna foto, captura serie ni registro de arranque de hardware físico. El procedimiento de escritura USB está documentado allí; el arranque en hardware sigue sin verificar. La transcripción completa y los pasos de compilación están en el README del repositorio.",
  limitsLabel: "06 - límites",
  limitsHeading: "Limitaciones conocidas",
  limitsBody:
    "Estos límites son reales y deliberados. CitraOS es un prototipo, no un sistema terminado.",
  limits: [
    "Registro de tareas de callback: como máximo 16 callbacks se ejecutan hasta el final cuando el shell los despacha; sin pilas por tarea, cambio de contexto, apropiamiento ni prioridad.",
    "Sin protección de memoria: sin paginación, modo usuario ni frontera de syscall; todo corre en ring 0.",
    "Sistema de archivos plano en memoria: 64 archivos de 4 KB; los datos se pierden al reiniciar.",
    "Montón de 64 KB: 1.024 bloques fijos de 64 bytes.",
    "Un solo núcleo, solo modo texto, sin red.",
    "El escáner solo hace coincidencia de patrones, con cuatro firmas de ejemplo.",
    "Las pruebas de host cubren el asignador y el sistema de archivos; una prueba de humo de QEMU comprueba que el núcleo llega al shell.",
    "Sin validación de hardware registrada.",
  ],
  roadmapLabel: "07 - hoja de ruta",
  roadmapHeading: "Hoja de ruta",
  roadmapBody: "Ordenada por utilidad, sin fechas prometidas.",
  roadmap: [
    "Pilas por tarea y un cambio de contexto cooperativo real.",
    "Paginación, espacio de direcciones de usuario y ruta de entrada de syscall.",
    "Planificación apropiativa guiada por el PIT.",
    "Un controlador ATA PIO y un sistema de archivos persistente en disco.",
    "Validación de hardware registrada en una máquina concreta.",
    "Un modo de shell por serie para uso sin pantalla.",
  ],
  releaseLabel: "08 - versión",
  releaseHeading: "v0.1.1",
  releaseBody:
    "Versión del código cortada desde main tras la revisión de exactitud del 2026-12-09. La etiqueta apunta al commit df7a66d. QEMU es el único entorno de arranque registrado.",
  releaseTagLabel: "etiqueta",
  releaseCommitLabel: "commit",
  releaseLink: "Leer el código en esta etiqueta",
  ctaLabel: "09 - código",
  ctaHeading: "Lee el código",
  ctaBody:
    "El repositorio público contiene el núcleo completo, las instrucciones exactas de compilación y QEMU, la evidencia de pruebas de host y de arranque, los límites y la hoja de ruta. La referencia de comandos del shell está en el README.",
  ctaPrimary: "Ver el repositorio",
  ctaSecondary: "Referencia de comandos",
  footerLeft: "$ citra-os - proyecto independiente de ingeniería de sistemas por Andrew Aliela",
  footerRight: "MIT · c++17 · x86 asm · i686",
  disclaimer:
    "No está afiliado al emulador Citra. La similitud del nombre es casual.",
};

const de: Dictionary = {
  metaTitle: "CitraOS - Minimaler i686-Kernel und Shell",
  metaDescription:
    "CitraOS ist ein unabhängiges Systemtechnik-Projekt: ein minimaler freistehender x86-Kernel und eine Shell in C++17 und NASM. Quellcode, Grenzen und Bauanleitung sind veröffentlicht.",
  brand: "CitraOS",
  navSource: "Quellcode",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "Ein minimaler freistehender x86-Kernel und eine Shell",
  heroBody:
    "Ein unabhängiges Systemtechnik-Projekt: ein i686-Kernel in C++17 und NASM-Assembler. Er startet aus einem GRUB-Multiboot-Image unter QEMU, ohne darunterliegendes Host-Betriebssystem. BIOS-Hardware ist ein Ziel, kein verifizierter Pfad.",
  terminalLabel: "qemu - serielles Protokoll",
  bootLog: BOOT_LOG,
  languageLabel: "Sprache",
  aboutLabel: "01 - über",
  aboutHeading: "Was ist CitraOS?",
  aboutBody1:
    "CitraOS ist ein unabhängiges Systemtechnik-Projekt: ein minimaler freistehender Betriebssystem-Prototyp für x86 (i686). Er startet aus einem GRUB-Multiboot-Image unter QEMU. BIOS-Hardware ist das Ziel, bleibt aber unverifiziert. Der Kernel ist in C++17 und NASM-Assembler geschrieben und bietet eine Text-Shell über wenige Kernel-Dienste.",
  aboutBody2:
    "Kernel, Boot-Übergabe, Heap-Allocator, Callback-Task-Register, Dateisystem im Speicher und Shell sind eigene Arbeit auf Basis von GRUB/Multiboot und einer standardmäßigen i686-elf-Cross-Toolchain. Es ist ein Forschungsprototyp, kein Allzweck-OS und kein Sicherheitsprodukt.",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: CONFIG,
  featuresLabel: "02 - funktionen",
  featuresHeading: "Was implementiert ist",
  featuresBody:
    "Kernel, Boot-Übergabe, Allocator, Callback-Register, Dateisystem und Shell sind eigene Arbeit. Der Bau stützt sich für den Start auf GRUB/Multiboot und auf eine standardmäßige i686-elf-Toolchain, NASM und CMake. Nichts hiervon behauptet Produktionsreife.",
  features: [
    {
      title: "Bare-Metal-Einstieg",
      description:
        "GRUB-Multiboot-Übergabe. boot.asm lädt eine flache GDT mit drei Deskriptoren (Null, Ring-0-Code, Ring-0-Daten), richtet den Stack ein und ruft kernel_main auf.",
    },
    {
      title: "Interrupts",
      description:
        "Gates für CPU-Ausnahmen 0-31, den 100-Hz-PIT (32) und die Tastatur (33), mit Panikbildschirm und Halt. Die Gates 34-255 sind nicht belegt.",
    },
    {
      title: "Tastatur und Anzeige",
      description:
        "PS/2-Scan-Code-Set 1 auf IRQ 1 übersetzt, und direkte VGA-Textausgabe 80x25 mit 16 Farben.",
    },
    {
      title: "Heap-Allocator",
      description:
        "Ein 64-KB-Bitmap-Allocator: 1.024 feste Blöcke zu 64 Byte mit explizitem Belegen und Freigeben.",
    },
    {
      title: "Callback-Aufgaben",
      description:
        "Ein Register mit 16 Callbacks. Ein Callback läuft vollständig, wenn die Shell ihn ausführt; keine Stacks pro Aufgabe, kein Kontextwechsel, keine Präemption, keine Priorität.",
    },
    {
      title: "Dateisystem im Speicher",
      description:
        "Eine flache Tabelle mit 64 Dateien, 32-Zeichen-Namen und je 4 KB. Keine Verzeichnisse, kein Festplattentreiber, keine Persistenz.",
    },
    {
      title: "Signatur-Scanner",
      description:
        "Vergleicht Hex-Byte-Muster mit Dateiinhalten und quarantäniert durch Umbenennen. Nur Musterabgleich; keine Isolation.",
    },
    {
      title: "Interaktive Shell",
      description:
        "15 eingebaute Befehle für Speicher, Aufgaben, Dateien, den Scanner und Neustart.",
    },
  ],
  specsLabel: "03 - technik-stack",
  specsHeading: "Systemspezifikationen",
  specs: [
    { key: "Architektur", value: "x86 (i686)" },
    { key: "Sprache", value: "C++17 + NASM-Assembler" },
    { key: "Anzeige", value: "VGA-Textmodus 80x25" },
    { key: "Speicher", value: "64-KB-Heap" },
    { key: "Aufgaben", value: "16 Callbacks (kein Kontextwechsel)" },
    { key: "Dateisystem", value: "Flach, im Speicher" },
    { key: "Shell", value: "15 Befehle" },
    { key: "Quellcode", value: "3.166 Zeilen / 29 Dateien" },
    { key: "Lizenz", value: "MIT" },
  ],
  scannerLabel: "04 - Umfang des Scanners",
  scannerHeading: "Was der Signatur-Scanner tut",
  scannerBody:
    "Er ist ein Byte-Musterabgleich im Kernel, keine Sicherheitsgrenze. Er liest Dateien aus dem Speicher-Dateisystem, sucht Hex-Byte-Muster aus einer Text-Signaturdatei und meldet den ersten Treffer mit einer Schweregrad. Quarantäne benennt die Datei in derselben Tabelle um; der Monitor ist ein registrierter Callback, der erneut scannt, wenn die Shell ihn ausführt.",
  scannerPoints: [
    "Scannt: Dateiinhalte im Speicher-Dateisystem, in 4.096-Byte-Puffern.",
    "Signaturen: Name|HexPattern|Severity-Zeilen aus signatures.db, standardmäßig vier Beispiele.",
    "Meldet: erste passende Signatur, Offset und Schweregrad (LOW bis CRITICAL).",
    "Nicht vorhanden: Isolation, Privilegientrennung, Sandbox, Speicherschutz oder dauerhaftes Auditprotokoll.",
  ],
  evidenceLabel: "05 - Nachweis",
  evidenceHeading: "In QEMU verifiziert",
  evidenceBody:
    "Echte serielle Ausgabe eines Builds dieses Baums am 2026-12-09, mit TCG ohne KVM. Die Shell erscheint auf der VGA-Konsole; nur Kernel-Diagnosen gehen über COM1.",
  evidenceCaption:
    "Artefakte: citra.bin 44.040 Byte; citra.iso 5.111.808 Byte.",
  evidenceNote:
    "Im Repository existiert kein Foto, keine serielle Aufzeichnung und kein Boot-Protokoll von physischer Hardware. Das USB-Schreibverfahren ist dort dokumentiert; der Hardware-Start bleibt unverifiziert. Vollständige Transkription und Bauschritte stehen im README des Repositories.",
  limitsLabel: "06 - grenzen",
  limitsHeading: "Bekannte Grenzen",
  limitsBody:
    "Diese Grenzen sind real und beabsichtigt. CitraOS ist ein Prototyp, kein fertiges System.",
  limits: [
    "Callback-Task-Register: höchstens 16 Callbacks laufen vollständig, wenn die Shell sie ausführt; keine Stacks pro Aufgabe, kein Kontextwechsel, keine Präemption, keine Priorität.",
    "Kein Speicherschutz: kein Paging, kein Usermode, keine Syscall-Grenze; alles läuft in Ring 0.",
    "Flaches Dateisystem im Speicher: 64 Dateien zu 4 KB; Daten gehen beim Neustart verloren.",
    "64-KB-Heap: 1.024 feste Blöcke zu 64 Byte.",
    "Ein Kern, nur Textmodus, kein Netzwerk.",
    "Der Scanner macht nur Musterabgleich, mit vier Beispielsignaturen.",
    "Host-Tests decken Allocator und Dateisystem ab; ein QEMU-Smoke-Test prüft, dass der Kernel die Shell erreicht.",
    "Keine aufgezeichnete Hardware-Validierung.",
  ],
  roadmapLabel: "07 - roadmap",
  roadmapHeading: "Roadmap",
  roadmapBody: "Nach Nutzen geordnet, ohne zugesagte Termine.",
  roadmap: [
    "Stacks pro Aufgabe und ein echter kooperativer Kontextwechsel.",
    "Paging, ein Usermode-Adressraum und ein Syscall-Einstiegspfad.",
    "Präemptive Planung über den PIT.",
    "Ein ATA-PIO-Treiber und ein dauerhaftes Dateisystem auf der Platte.",
    "Aufgezeichnete Hardware-Validierung auf einem benannten Rechner.",
    "Ein serieller Shell-Modus für den Betrieb ohne Bildschirm.",
  ],
  releaseLabel: "08 - version",
  releaseHeading: "v0.1.1",
  releaseBody:
    "Quellversion aus main nach der Genauigkeitsprüfung vom 2026-12-09. Das Tag zeigt auf Commit df7a66d. QEMU ist die einzige dokumentierte Startumgebung.",
  releaseTagLabel: "Tag",
  releaseCommitLabel: "Commit",
  releaseLink: "Quellcode an diesem Tag lesen",
  ctaLabel: "09 - quellcode",
  ctaHeading: "Den Quellcode lesen",
  ctaBody:
    "Das öffentliche Repository enthält den vollständigen Kernel, genaue Bau- und QEMU-Anweisungen, Nachweise aus Host- und Boot-Tests, Grenzen und Roadmap. Die Shell-Befehlsreferenz steht im README.",
  ctaPrimary: "Repository ansehen",
  ctaSecondary: "Shell-Befehlsreferenz",
  footerLeft: "$ citra-os - unabhängiges Systemtechnik-Projekt von Andrew Aliela",
  footerRight: "MIT · c++17 · x86 asm · i686",
  disclaimer:
    "Nicht mit dem Citra-Emulator verbunden. Die Namensähnlichkeit ist zufällig.",
};

const ja: Dictionary = {
  metaTitle: "CitraOS - 最小限のi686カーネルとシェル",
  metaDescription:
    "CitraOSは独立したシステムエンジニアリングプロジェクトです。C++17とNASMで書かれた最小限のx86カーネルとシェル。ソース、制約、ビルド手順を公開しています。",
  brand: "CitraOS",
  navSource: "ソース",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "最小限のx86カーネルとシェル",
  heroBody:
    "独立したシステムエンジニアリングプロジェクトです。i686カーネルをC++17とNASMアセンブリで記述しています。QEMU上でGRUB Multibootイメージから起動し、下にホストOSはありません。BIOSハードウェアは目標であり、検証済みの経路ではありません。",
  terminalLabel: "qemu - シリアルログ",
  bootLog: BOOT_LOG,
  languageLabel: "言語",
  aboutLabel: "01 - 概要",
  aboutHeading: "CitraOSとは？",
  aboutBody1:
    "CitraOSは独立したシステムエンジニアリングプロジェクトで、x86（i686）向けの最小限のベアメタルOSプロトタイプです。QEMU上でGRUB Multibootイメージから起動します。BIOSハードウェアは目標ですが未検証です。カーネルはC++17とNASMアセンブリで書かれ、少数のカーネル機能の上にテキストシェルを提供します。",
  aboutBody2:
    "カーネル、ブート引き渡し、ヒープアロケータ、コールバックタスクレジストリ、メモリ内ファイルシステム、シェルは、GRUB/Multibootと標準的なi686-elfクロスコンパイラツールチェーン上に構築した独自の成果物です。研究用プロトタイプであり、汎用OSでもセキュリティ製品でもありません。",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: CONFIG,
  featuresLabel: "02 - 機能",
  featuresHeading: "実装されているもの",
  featuresBody:
    "カーネル、ブート引き渡し、アロケータ、コールバックレジストリ、ファイルシステム、シェルは独自の成果物です。ビルドは起動にGRUB/Multiboot、標準的なi686-elfツールチェーン、NASM、CMakeに依存します。本番品質を主張するものではありません。",
  features: [
    {
      title: "ベアメタル起動",
      description:
        "GRUB Multibootの引き渡し。boot.asmが3つのディスクリプタ（null、リング0コード、リング0データ）からなるフラットGDTを読み込み、スタックを用意してkernel_mainを呼びます。",
    },
    {
      title: "割り込み",
      description:
        "CPU例外0-31、100 HzのPIT（32）、キーボード（33）のゲート。パニック画面と停止を備えます。ゲート34-255は未設定です。",
    },
    {
      title: "キーボードと表示",
      description:
        "IRQ 1でPS/2スキャンコードセット1を変換し、16色のVGAテキストを80x25で直接出力します。",
    },
    {
      title: "ヒープアロケータ",
      description:
        "64 KBのビットマップアロケータ。64バイト固定ブロック1,024個を明示的に確保・解放します。",
    },
    {
      title: "コールバックタスク",
      description:
        "16個のコールバックのレジストリ。シェルがディスパッチするとコールバックが最後まで実行されます。タスクごとのスタック、コンテキスト切り替え、プリエンプション、優先度はありません。",
    },
    {
      title: "メモリ内ファイルシステム",
      description:
        "64ファイル、32文字の名前、各4 KBのフラットなテーブル。ディレクトリ、ディスクドライバ、永続化はありません。",
    },
    {
      title: "シグネチャスキャナ",
      description:
        "16進バイトパターンをファイル内容と照合し、名前変更で隔離します。パターン照合のみで、分離は行いません。",
    },
    {
      title: "対話型シェル",
      description:
        "メモリ、タスク、ファイル、スキャナ、再起動のための15個の組み込みコマンド。",
    },
  ],
  specsLabel: "03 - 技術スタック",
  specsHeading: "システム仕様",
  specs: [
    { key: "アーキテクチャ", value: "x86 (i686)" },
    { key: "言語", value: "C++17 + NASMアセンブリ" },
    { key: "表示", value: "VGAテキストモード 80x25" },
    { key: "メモリ", value: "64 KBヒープ" },
    { key: "タスク", value: "16コールバック（コンテキスト切り替えなし）" },
    { key: "ファイルシステム", value: "フラット、メモリ内" },
    { key: "シェル", value: "15コマンド" },
    { key: "ソース", value: "3,166行 / 29ファイル" },
    { key: "ライセンス", value: "MIT" },
  ],
  scannerLabel: "04 - スキャナの範囲",
  scannerHeading: "シグネチャスキャナが行うこと",
  scannerBody:
    "これはカーネル内のバイトパターン照合器であり、セキュリティ境界ではありません。メモリ内ファイルシステムからファイルを読み、テキストのシグネチャファイルから読み込んだ16進バイトパターンを検索し、最初の一致を重大度とともに報告します。隔離は同じテーブル内で名前を変更するだけです。モニターは登録されたコールバックで、シェルがディスパッチすると再スキャンします。",
  scannerPoints: [
    "スキャン対象：メモリ内ファイルシステムのファイル内容、4,096バイトのバッファ単位。",
    "シグネチャ：signatures.dbのName|HexPattern|Severity行。既定では4件の例。",
    "報告：最初に一致したシグネチャ、オフセット、重大度（LOW〜CRITICAL）。",
    "提供しないもの：分離、特権分離、サンドボックス、メモリ保護、永続的な監査ログ。",
  ],
  evidenceLabel: "05 - 証拠",
  evidenceHeading: "QEMUで検証済み",
  evidenceBody:
    "2026-12-09にこのツリーをビルドした際の実際のシリアル出力です。KVMなしのTCGを使用。シェルはVGAコンソールに表示され、カーネル診断のみがCOM1に送られます。",
  evidenceCaption:
    "ビルド成果物：citra.bin 44,040バイト、citra.iso 5,111,808バイト。",
  evidenceNote:
    "物理ハードウェアの写真、シリアル記録、起動ログはリポジトリに存在しません。USB書き込み手順はそこに記載されていますが、ハードウェア起動は未検証です。完全な記録とビルド手順はリポジトリのREADMEにあります。",
  limitsLabel: "06 - 制約",
  limitsHeading: "既知の制約",
  limitsBody:
    "これらの制約は現実的で意図的なものです。CitraOSはプロトタイプであり、完成したシステムではありません。",
  limits: [
    "コールバックタスクレジストリ：シェルがディスパッチすると最大16個のコールバックが最後まで実行されます。タスクごとのスタック、コンテキスト切り替え、プリエンプション、優先度はありません。",
    "メモリ保護なし：ページング、ユーザーモード、syscall境界がなく、すべてリング0で動作します。",
    "フラットなメモリ内ファイルシステム：64ファイル、各4 KB。再起動でデータは失われます。",
    "64 KBヒープ：64バイト固定ブロック1,024個。",
    "シングルコア、テキストモードのみ、ネットワークなし。",
    "スキャナはパターン照合のみで、例示的なシグネチャ4件。",
    "ホストテストはアロケータとファイルシステムを対象とし、QEMUスモークテストがカーネルのシェル到達を確認します。",
    "記録されたハードウェア検証はありません。",
  ],
  roadmapLabel: "07 - ロードマップ",
  roadmapHeading: "ロードマップ",
  roadmapBody: "約束した日付ではなく、有用性の順に並べています。",
  roadmap: [
    "タスクごとのスタックと実際の協調型コンテキスト切り替え。",
    "ページング、ユーザーモードアドレス空間、syscall入口。",
    "PITによるプリエンプティブスケジューリング。",
    "ATA PIOドライバと永続的なディスクファイルシステム。",
    "特定のマシンでの記録されたハードウェア検証。",
    "ヘッドレス利用のためのシリアル対応シェルモード。",
  ],
  releaseLabel: "08 - リリース",
  releaseHeading: "v0.1.1",
  releaseBody:
    "2026-12-09 の正確性レビュー後に main から切ったソースリリースです。タグはコミット df7a66d を指します。記録された起動環境は QEMU のみです。",
  releaseTagLabel: "タグ",
  releaseCommitLabel: "コミット",
  releaseLink: "このタグのソースを読む",
  ctaLabel: "09 - ソース",
  ctaHeading: "ソースを読む",
  ctaBody:
    "公開リポジトリには、完全なカーネル、正確なビルドとQEMUの手順、ホストテストと起動テストの証拠、制約、ロードマップがあります。シェルコマンドのリファレンスはREADMEにあります。",
  ctaPrimary: "リポジトリを見る",
  ctaSecondary: "シェルコマンド一覧",
  footerLeft: "$ citra-os - Andrew Alielaによる独立したシステムエンジニアリングプロジェクト",
  footerRight: "MIT · c++17 · x86 asm · i686",
  disclaimer:
    "Citraエミュレータとは無関係です。名前の類似は偶然です。",
};

const pt: Dictionary = {
  metaTitle: "CitraOS - Núcleo e shell i686 minimalistas",
  metaDescription:
    "CitraOS é um projeto independente de engenharia de sistemas: um núcleo e um shell x86 minimalistas em C++17 e NASM. Código, limites e instruções de compilação publicados.",
  brand: "CitraOS",
  navSource: "código",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "Um núcleo e um shell x86 minimalistas, sem sistema anfitrião",
  heroBody:
    "Um projeto independente de engenharia de sistemas: um núcleo i686 escrito em C++17 e assembly NASM. Ele inicia a partir de uma imagem GRUB Multiboot no QEMU, sem sistema operacional anfitrião por baixo. O hardware BIOS é um alvo, não um caminho verificado.",
  terminalLabel: "qemu - registro serial",
  bootLog: BOOT_LOG,
  languageLabel: "Idioma",
  aboutLabel: "01 - sobre",
  aboutHeading: "O que é o CitraOS?",
  aboutBody1:
    "CitraOS é um projeto independente de engenharia de sistemas: um protótipo mínimo de sistema operacional para x86 (i686). Ele inicia a partir de uma imagem GRUB Multiboot no QEMU. O hardware BIOS é o alvo, mas continua não verificado. O núcleo é escrito em C++17 e assembly NASM e expõe um shell de texto sobre um pequeno conjunto de serviços do núcleo.",
  aboutBody2:
    "O núcleo, a entrega de boot, o alocador de heap, o registro de tarefas de callback, o sistema de arquivos em memória e o shell são trabalho original construído sobre GRUB/Multiboot e uma toolchain cruzada i686-elf padrão. É um protótipo de pesquisa, não um SO de propósito geral nem um produto de segurança.",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: CONFIG,
  featuresLabel: "02 - recursos",
  featuresHeading: "O que está implementado",
  featuresBody:
    "O núcleo, a entrega de boot, o alocador, o registro de callbacks, o sistema de arquivos e o shell são trabalho original. A compilação depende do GRUB/Multiboot para o boot e de uma toolchain i686-elf padrão, NASM e CMake. Nada aqui afirma maturidade de produção.",
  features: [
    {
      title: "Entrada bare-metal",
      description:
        "Entrega GRUB Multiboot. boot.asm carrega uma GDT plana de três descritores (nulo, código ring 0, dados ring 0), prepara a pilha e chama kernel_main.",
    },
    {
      title: "Interrupções",
      description:
        "Portas para as exceções de CPU 0-31, o PIT de 100 Hz (32) e o teclado (33), com tela de pânico e parada. As portas 34-255 não estão presentes.",
    },
    {
      title: "Teclado e tela",
      description:
        "O conjunto de códigos PS/2 1 traduzido na IRQ 1, e saída de texto VGA 80x25 direta em 16 cores.",
    },
    {
      title: "Alocador de heap",
      description:
        "Um alocador de bitmap de 64 KB: 1.024 blocos fixos de 64 bytes com alocação e liberação explícitas.",
    },
    {
      title: "Tarefas de callback",
      description:
        "Um registro de 16 callbacks. Um callback executa até o fim quando o shell o despacha; sem pilhas por tarefa, troca de contexto, preempção ou prioridade.",
    },
    {
      title: "Sistema de arquivos em memória",
      description:
        "Uma tabela plana de 64 arquivos, nomes de 32 caracteres e 4 KB cada. Sem diretórios, sem driver de disco, sem persistência.",
    },
    {
      title: "Scanner de assinaturas",
      description:
        "Compara padrões de bytes hexadecimais com o conteúdo dos arquivos e coloca em quarentena renomeando. Apenas correspondência de padrões; sem isolamento.",
    },
    {
      title: "Shell interativo",
      description:
        "15 comandos embutidos para memória, tarefas, arquivos, o scanner e reinicialização.",
    },
  ],
  specsLabel: "03 - pilha tecnológica",
  specsHeading: "Especificações do sistema",
  specs: [
    { key: "Arquitetura", value: "x86 (i686)" },
    { key: "Linguagem", value: "C++17 + assembly NASM" },
    { key: "Exibição", value: "Modo texto VGA 80x25" },
    { key: "Memória", value: "Heap de 64 KB" },
    { key: "Tarefas", value: "16 callbacks (sem troca de contexto)" },
    { key: "Sistema de arquivos", value: "Plano, em memória" },
    { key: "Shell", value: "15 comandos" },
    { key: "Código", value: "3.166 linhas / 29 arquivos" },
    { key: "Licença", value: "MIT" },
  ],
  scannerLabel: "04 - escopo do scanner",
  scannerHeading: "O que o scanner de assinaturas faz",
  scannerBody:
    "É um comparador de padrões de bytes dentro do núcleo, não uma fronteira de segurança. Ele lê arquivos do sistema em memória, procura padrões de bytes hexadecimais carregados de um arquivo de assinaturas de texto e reporta a primeira correspondência com uma severidade. A quarentena renomeia o arquivo na mesma tabela; o monitor é um callback registrado que reexamina quando o shell o despacha.",
  scannerPoints: [
    "Examina: o conteúdo dos arquivos do sistema em memória, em buffers de 4.096 bytes.",
    "Assinaturas: linhas Name|HexPattern|Severity de signatures.db, quatro exemplos por padrão.",
    "Reporta: a primeira assinatura correspondente, o deslocamento e a severidade (LOW a CRITICAL).",
    "Não fornece: isolamento, separação de privilégios, sandbox, proteção de memória ou registro de auditoria durável.",
  ],
  evidenceLabel: "05 - evidência",
  evidenceHeading: "Verificado no QEMU",
  evidenceBody:
    "Saída serial real de uma compilação desta árvore em 2026-12-09, com TCG sem KVM. O shell aparece no console VGA; apenas diagnósticos do núcleo vão para a COM1.",
  evidenceCaption:
    "Artefatos: citra.bin 44.040 bytes; citra.iso 5.111.808 bytes.",
  evidenceNote:
    "Não existe no repositório nenhuma foto, captura serial ou registro de boot de hardware físico. O procedimento de gravação USB está documentado ali; o boot em hardware continua não verificado. A transcrição completa e os passos de compilação estão no README do repositório.",
  limitsLabel: "06 - limites",
  limitsHeading: "Limitações conhecidas",
  limitsBody:
    "Estes limites são reais e deliberados. O CitraOS é um protótipo, não um sistema pronto.",
  limits: [
    "Registro de tarefas de callback: no máximo 16 callbacks executam até o fim quando o shell os despacha; sem pilhas por tarefa, troca de contexto, preempção ou prioridade.",
    "Sem proteção de memória: sem paginação, modo usuário ou fronteira de syscall; tudo roda no ring 0.",
    "Sistema de arquivos plano em memória: 64 arquivos de 4 KB; os dados são perdidos ao reiniciar.",
    "Heap de 64 KB: 1.024 blocos fixos de 64 bytes.",
    "Um núcleo, apenas modo texto, sem rede.",
    "O scanner faz apenas correspondência de padrões, com quatro assinaturas de exemplo.",
    "Os testes de host cobrem o alocador e o sistema de arquivos; um teste de fumaça do QEMU verifica que o núcleo chega ao shell.",
    "Nenhuma validação de hardware registrada.",
  ],
  roadmapLabel: "07 - roteiro",
  roadmapHeading: "Roteiro",
  roadmapBody: "Ordenado por utilidade, sem datas prometidas.",
  roadmap: [
    "Pilhas por tarefa e uma troca de contexto cooperativa real.",
    "Paginação, espaço de endereços de usuário e caminho de entrada de syscall.",
    "Agendamento preemptivo guiado pelo PIT.",
    "Um driver ATA PIO e um sistema de arquivos persistente em disco.",
    "Validação de hardware registrada em uma máquina nomeada.",
    "Um modo de shell via serial para uso sem tela.",
  ],
  releaseLabel: "08 - versão",
  releaseHeading: "v0.1.1",
  releaseBody:
    "Versão do código cortada de main após a revisão de exatidão de 2026-12-09. A etiqueta aponta para o commit df7a66d. O QEMU é o único ambiente de arranque registado.",
  releaseTagLabel: "etiqueta",
  releaseCommitLabel: "commit",
  releaseLink: "Ler o código nesta etiqueta",
  ctaLabel: "09 - versão",
  ctaHeading: "Leia o código",
  ctaBody:
    "O repositório público contém o núcleo completo, instruções exatas de compilação e QEMU, evidência de testes de host e de boot, limites e roteiro. A referência de comandos do shell está no README.",
  ctaPrimary: "Ver o repositório",
  ctaSecondary: "Referência de comandos",
  footerLeft: "$ citra-os - projeto independente de engenharia de sistemas por Andrew Aliela",
  footerRight: "MIT · c++17 · x86 asm · i686",
  disclaimer:
    "Não é afiliado ao emulador Citra. A semelhança de nome é coincidência.",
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
