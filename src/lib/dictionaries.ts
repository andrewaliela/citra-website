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
  scopeLabel: string;
  scopeHeading: string;
  scopeBody: string;
  scope: string[];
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
  metaDescription: "CitraOS is an independent systems engineering project: a minimal freestanding x86 kernel and shell in C++17 and NASM. Source, operating scope and build instructions are published.",
  brand: "CitraOS",
  navSource: "source",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "A minimal freestanding x86 kernel and shell",
  heroBody: "i686 kernel written in C++17 and NASM assembly. Boots from a GRUB Multiboot image under QEMU, with no host operating system underneath. QEMU is the verified runtime for this release.",
  terminalLabel: "qemu - serial log",
  bootLog: [
    {
      kind: "prompt",
      text: "$ qemu-system-i386 -cdrom build/citra.iso"
    },
    {
      kind: "ok",
      text: "[CitraOS] Kernel starting..."
    },
    {
      kind: "ok",
      text: "[CitraOS] GDT: flat 3-entry table loaded (0x08 code, 0x10 data)"
    },
    {
      kind: "ok",
      text: "[CitraOS] IDT: 34 gates installed (0-31 exceptions, 32 timer, 33 keyboard)"
    },
    {
      kind: "ok",
      text: "[CitraOS] Created default signature database"
    },
    {
      kind: "ok",
      text: "[CitraOS] Boot complete!"
    },
    {
      kind: "ready",
      text: "[CitraOS] shell ready"
    }
  ],
  languageLabel: "Language",
  aboutLabel: "01 - about",
  aboutHeading: "What is CitraOS?",
  aboutBody1: "CitraOS is a text shell running over a small set of kernel facilities.",
  aboutBody2: "The kernel, boot handoff, heap allocator, callback task registry, in-memory filesystem and shell are built on GRUB/Multiboot and a standard i686-elf cross-compiler toolchain.",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: "[kernel]\nname        = citra-os\narch        = i686\nlang        = c++17 + x86 asm\nboot        = multiboot (grub)\ngdt         = flat 3-entry (null, ring-0 code, ring-0 data)\nidt         = 34 gates (0-31 exceptions, 32 timer, 33 keyboard)\ndisplay     = vga text 80x25\nheap        = 64 kb\ntasks       = 16 callbacks (no context switch)\nfs          = flat in-memory\nsecurity    = byte-pattern scanner\nshell       = 15 commands\nlicense     = mit",
  featuresLabel: "02 - features",
  featuresHeading: "What is implemented",
  featuresBody: "",
  features: [
    {
      title: "Bare-metal entry",
      description: "GRUB Multiboot handoff. boot.asm loads a flat 3-entry GDT (null, ring-0 code, ring-0 data), sets up the stack and calls kernel_main."
    },
    {
      title: "Interrupts",
      description: "Gates for CPU exceptions 0-31, the 100 Hz PIT (32) and the keyboard (33), with a panic screen and halt. Entries 34-255 are not present."
    },
    {
      title: "Keyboard and display",
      description: "PS/2 scan-code set 1 translated on IRQ 1, and direct 80x25 VGA text output with 16 colours."
    },
    {
      title: "Heap allocator",
      description: "A 64 KB bitmap allocator: 1,024 fixed 64-byte blocks with explicit allocate and free."
    },
    {
      title: "Callback tasks",
      description: "A registry of 16 callbacks. A callback runs to completion when the shell dispatches it; there are no per-task stacks, context switches, preemption or priority."
    },
    {
      title: "In-memory filesystem",
      description: "A flat table of 64 files, 32-character names and 4 KB each. No directories, no disk driver, no persistence."
    },
    {
      title: "Signature scanner",
      description: "Matches hex byte patterns against file contents and quarantines by renaming. Pattern matching only; no isolation."
    },
    {
      title: "Interactive shell",
      description: "15 built-in commands for memory, tasks, files, the scanner and reboot."
    }
  ],
  specsLabel: "03 - tech stack",
  specsHeading: "System specifications",
  specs: [
    {
      key: "Architecture",
      value: "x86 (i686)"
    },
    {
      key: "Language",
      value: "C++17 + NASM assembly"
    },
    {
      key: "Display",
      value: "VGA text mode 80x25"
    },
    {
      key: "Memory",
      value: "64 KB heap"
    },
    {
      key: "Tasks",
      value: "16 callbacks (no context switch)"
    },
    {
      key: "Filesystem",
      value: "Flat, in-memory"
    },
    {
      key: "Shell",
      value: "15 commands"
    },
    {
      key: "Source",
      value: "3,205 lines / 30 files"
    },
    {
      key: "License",
      value: "MIT"
    }
  ],
  scannerLabel: "04 - scanner scope",
  scannerHeading: "What the signature scanner does",
  scannerBody: "It is a byte-pattern matcher inside the kernel, not an antivirus. It reads files from the in-memory filesystem, searches for hex byte patterns loaded from a plain-text signature file, and reports the first match. Quarantine renames the file while the monitor is a callback that re-scans when dispatched.",
  scannerPoints: [
    "Scans: file contents in the in-memory filesystem, in 4,096-byte buffers.",
    "Signatures: Name|HexPattern|Severity lines from signatures.db, four examples by default.",
    "Reports: first matching signature, offset and severity (LOW to CRITICAL).",
    "Out of scope: isolation, privilege separation, sandboxing, memory protection and a durable audit log."
  ],
  evidenceLabel: "05 - evidence",
  evidenceHeading: "Verified in QEMU",
  evidenceBody: "",
  evidenceCaption: "Build artifacts: citra.bin 44,088 bytes; citra.iso 5,111,808 bytes.",
  evidenceNote: "",
  scopeLabel: "06 - operating scope",
  scopeHeading: "What this release covers",
  scopeBody: "This release implements a focused kernel and shell. Each item below states what is included and what is out of scope.",
  scope: [
    "Callback task registry: up to 16 callbacks run to completion when the shell dispatches them. Per-task stacks, context switches, preemption and priority are out of scope.",
    "Ring-0 memory model: everything runs in ring 0. Paging, virtual memory, user mode and a syscall boundary are out of scope.",
    "Flat in-memory filesystem: 64 files, 32-character names and 4 KB each; directories, disk drivers and persistence are out of scope, so data resets on reboot.",
    "64 KB heap: 1,024 fixed 64-byte blocks; a request up to 64 bytes consumes one block, and larger requests are out of scope.",
    "Platform: single core and VGA text mode 80x25. SMP, APIC, ACPI, framebuffer graphics and networking are out of scope.",
    "Signature scanner: byte-pattern matching against file contents with four example signatures; isolation, privilege separation, sandboxing and detection quality are out of scope.",
    "IDT: gates 0-33 are populated; gates 34-255 are out of scope.",
    "Verification: a QEMU boot and shell smoke test plus 24 host tests covering the allocator, in-memory filesystem, callback task registry and pure scanner helpers. Unit tests for the GDT, IDT, interrupt stubs, screen and live shell integration, and physical hardware validation, are out of scope for this release."
  ],
  roadmapLabel: "07 - roadmap",
  roadmapHeading: "Roadmap",
  roadmapBody: "",
  roadmap: [],
  releaseLabel: "08 - release",
  releaseHeading: "v0.1.1",
  releaseBody: "",
  releaseTagLabel: "tag",
  releaseCommitLabel: "commit",
  releaseLink: "Read the source at this tag",
  ctaLabel: "09 - source",
  ctaHeading: "Read the source",
  ctaBody: "The repo contains build instructions, operating scope and the shell command reference in the README.",
  ctaPrimary: "Contact the author",
  ctaSecondary: "Shell command reference",
  footerLeft: "$ CitraOs - by Andrew Aliela",
  footerRight: "MIT · c++17 · x86 asm · i686",
  disclaimer: "Not affiliated with the Citra emulator. The similar name is coincidental."
};

const sw: Dictionary = {
  metaTitle: "CitraOS - Kiini na Ganda Dogo la i686",
  metaDescription: "CitraOS ni mradi huru wa uhandisi wa mifumo: kiini na ganda dogo vya x86 kwa C++17 na NASM. Chanzo, wigo wa uendeshaji na maelekezo ya ujenzi vimechapishwa.",
  brand: "CitraOS",
  navSource: "chanzo",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "Kiini na ganda dogo vya x86 visivyotegemea mfumo mwingine",
  heroBody: "Kernel ya i686 iliyoandikwa katika C++17 na lugha ya NASM. Inaanza kutoka picha ya GRUB Multiboot chini ya QEMU, bila mfumo mwingine wa uendeshaji chini yake. QEMU ndiyo mazingira yaliyothibitishwa kwa toleo hili.",
  terminalLabel: "qemu - kumbukumbu ya serial",
  bootLog: [
    {
      kind: "prompt",
      text: "$ qemu-system-i386 -cdrom build/citra.iso"
    },
    {
      kind: "ok",
      text: "[CitraOS] Kernel starting..."
    },
    {
      kind: "ok",
      text: "[CitraOS] GDT: flat 3-entry table loaded (0x08 code, 0x10 data)"
    },
    {
      kind: "ok",
      text: "[CitraOS] IDT: 34 gates installed (0-31 exceptions, 32 timer, 33 keyboard)"
    },
    {
      kind: "ok",
      text: "[CitraOS] Created default signature database"
    },
    {
      kind: "ok",
      text: "[CitraOS] Boot complete!"
    },
    {
      kind: "ready",
      text: "[CitraOS] shell ready"
    }
  ],
  languageLabel: "Lugha",
  aboutLabel: "01 - kuhusu",
  aboutHeading: "CitraOS ni nini?",
  aboutBody1: "CitraOS ni shell ya maandishi inayoendeshwa juu ya seti ndogo ya vipengele vya kernel.",
  aboutBody2: "Kernel, uhamishaji wa boot, allocator ya heap, rejista ya callback, mfumo wa faili wa kumbukumbu na shell zimejengwa juu ya GRUB/Multiboot na toolchain ya kawaida ya i686-elf.",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: "[kernel]\nname        = citra-os\narch        = i686\nlang        = c++17 + x86 asm\nboot        = multiboot (grub)\ngdt         = flat 3-entry (null, ring-0 code, ring-0 data)\nidt         = 34 gates (0-31 exceptions, 32 timer, 33 keyboard)\ndisplay     = vga text 80x25\nheap        = 64 kb\ntasks       = 16 callbacks (no context switch)\nfs          = flat in-memory\nsecurity    = byte-pattern scanner\nshell       = 15 commands\nlicense     = mit",
  featuresLabel: "02 - vipengele",
  featuresHeading: "Kilichotekelezwa",
  featuresBody: "",
  features: [
    {
      title: "Kuingia bila mfumo mwingine",
      description: "Mkabidhiano wa GRUB Multiboot. boot.asm hupakia GDT tambarare ya deskripta tatu (null, msimbo wa ring 0, data ya ring 0), huandaa rafu na kuita kernel_main."
    },
    {
      title: "Kukatiza",
      description: "Milango ya hitilafu za CPU 0-31, PIT ya 100 Hz (32) na kibodi (33), pamoja na skrini ya hofu na kusimamisha. Milango 34-255 haipo."
    },
    {
      title: "Kibodi na onyesho",
      description: "Msimbo wa skana wa PS/2 seti 1 unaotafsiriwa kwenye IRQ 1, na onyesho la maandishi la VGA 80x25 lenye rangi 16."
    },
    {
      title: "Kitenga cha kumbukumbu",
      description: "Kitenga cha bitmap cha KB 64: vitalu 1,024 visivyobadilika vya baiti 64 na ugawaji na uachishaji wazi."
    },
    {
      title: "Kazi za mwitikio",
      description: "Rejista ya kazi 16. Kazi hukimbia hadi mwisho ganda linapoituma; hakuna rafu za kila kazi, ubadilishaji wa muktadha, ukiritimba wala kipaumbele."
    },
    {
      title: "Mfumo wa faili kwenye kumbukumbu",
      description: "Jedwali tambarare la faili 64, majina ya herufi 32 na KB 4 kila moja. Hakuna folda, kiendeshi cha diski wala uhifadhi wa kudumu."
    },
    {
      title: "Skana ya saini",
      description: "Hulinganisha mifumo ya baiti za hex na maudhui ya faili na kuweka karantini kwa kubadilisha jina. Ulinganisho wa mifumo tu; hakuna kutenganisha."
    },
    {
      title: "Ganda la kuingiliana",
      description: "Amri 15 zilizojengwa ndani kwa kumbukumbu, kazi, faili, skana na kuwasha upya."
    }
  ],
  specsLabel: "03 - teknolojia",
  specsHeading: "Vipimo vya mfumo",
  specs: [
    {
      key: "Usanifu",
      value: "x86 (i686)"
    },
    {
      key: "Lugha",
      value: "C++17 + lugha ya mashine ya NASM"
    },
    {
      key: "Onyesho",
      value: "Hali ya maandishi ya VGA 80x25"
    },
    {
      key: "Kumbukumbu",
      value: "Kitenga cha KB 64"
    },
    {
      key: "Kazi",
      value: "16 za mwitikio (hakuna ubadilishaji wa muktadha)"
    },
    {
      key: "Mfumo wa faili",
      value: "Tambarare, kwenye kumbukumbu"
    },
    {
      key: "Ganda",
      value: "Amri 15"
    },
    {
      key: "Chanzo",
      value: "Mistari 3,205 / faili 30"
    },
    {
      key: "Leseni",
      value: "MIT"
    }
  ],
  scannerLabel: "04 - wigo wa skana",
  scannerHeading: "Skana ya saini hufanya nini",
  scannerBody: "Ni kilinganishi cha mifumo ya baiti ndani ya kernel, si antivirus. Inasoma faili kutoka mfumo wa faili wa kumbukumbu, hutafuta mifumo ya baiti ya hex iliyopakiwa kutoka faili ya saini ya maandishi, na huripoti mechi ya kwanza. Quarantine hubadilisha jina la faili wakati monitor ni callback inayokagua tena inapotumwa.",
  scannerPoints: [
    "Huskena: maudhui ya faili kwenye mfumo wa kumbukumbu, katika bafa za baiti 4,096.",
    "Saini: mistari ya Name|HexPattern|Severity kutoka signatures.db, mifano minne kwa chaguo-msingi.",
    "Huripoti: saini ya kwanza inayolingana, nafasi na kiwango (LOW hadi CRITICAL).",
    "Nje ya wigo: kutenganisha, kutenganisha mapendeleo, sandbox, ulinzi wa kumbukumbu na kumbukumbu ya ukaguzi ya kudumu."
  ],
  evidenceLabel: "05 - ushahidi",
  evidenceHeading: "Imethibitishwa katika QEMU",
  evidenceBody: "",
  evidenceCaption: "Matokeo ya ujenzi: citra.bin baiti 44,088; citra.iso baiti 5,111,808.",
  evidenceNote: "",
  scopeLabel: "06 - wigo wa uendeshaji",
  scopeHeading: "Toleo hili linafunika nini",
  scopeBody: "Toleo hili hutekeleza kiini na ganda lenye mwelekeo mahususi. Kila kipengele hapa chini kinaeleza kilichojumuishwa na kilicho nje ya wigo.",
  scope: [
    "Rejista ya kazi za mwitikio: hadi kazi 16 za mwitikio hukimbia hadi mwisho ganda linapozituma. Rafu za kila kazi, ubadilishaji wa muktadha, ukiritimba na kipaumbele viko nje ya wigo.",
    "Mfumo wa kumbukumbu wa ring 0: kila kitu hukimbia katika ring 0. Paging, kumbukumbu pepe, hali ya mtumiaji na mpaka wa syscall viko nje ya wigo.",
    "Mfumo tambarare wa faili kwenye kumbukumbu: faili 64, majina ya herufi 32 na KB 4 kila moja; folda, viendeshi vya diski na uhifadhi wa kudumu viko nje ya wigo, hivyo data huanza upya baada ya kuwasha upya.",
    "Kitenga cha KB 64: vitalu 1,024 visivyobadilika vya baiti 64; ombi la hadi baiti 64 hutumia kizuia kimoja, na maombi makubwa zaidi yako nje ya wigo.",
    "Jukwaa: msingi mmoja na hali ya maandishi ya VGA 80x25. SMP, APIC, ACPI, michoro ya framebuffer na mtandao viko nje ya wigo.",
    "Skana ya saini: ulinganisho wa mifumo ya baiti za hex na maudhui ya faili kwa saini nne za mfano; kutenganisha, kutenganisha mapendeleo, sandbox na ubora wa utambuzi viko nje ya wigo.",
    "IDT: milango 0-33 imejazwa; milango 34-255 iko nje ya wigo.",
    "Uthibitisho: jaribio la moshi la kuwasha QEMU na ganda pamoja na majaribio 24 ya mwenyeji yanayofunika kitenga, mfumo wa faili wa kumbukumbu, rejista ya kazi za callback na wasaidizi safi wa skana. Majaribio ya kitengo kwa GDT, IDT, stubs za kukatiza, skrini na ushirikiano wa moja kwa moja wa ganda, pamoja na uthibitisho wa maunzi halisi, viko nje ya wigo wa toleo hili."
  ],
  roadmapLabel: "07 - mpango",
  roadmapHeading: "Mpango wa maendeleo",
  roadmapBody: "",
  roadmap: [],
  releaseLabel: "08 - toleo",
  releaseHeading: "v0.1.1",
  releaseBody: "",
  releaseTagLabel: "lebo",
  releaseCommitLabel: "commit",
  releaseLink: "Soma chanzo kwenye lebo hii",
  ctaLabel: "09 - chanzo",
  ctaHeading: "Soma chanzo",
  ctaBody: "Hazina ina maelekezo ya kujenga, wigo wa uendeshaji na marejeleo ya amri za shell kwenye README.",
  ctaPrimary: "Wasiliana na mwandishi",
  ctaSecondary: "Marejeleo ya amri za ganda",
  footerLeft: "$ CitraOs - by Andrew Aliela",
  footerRight: "MIT · c++17 · x86 asm · i686",
  disclaimer: "Hauhusiani na emulator ya Citra. Kufanana kwa jina ni bahati mbaya."
};

const fr: Dictionary = {
  metaTitle: "CitraOS - Noyau et shell i686 minimalistes",
  metaDescription: "CitraOS est un projet indépendant d'ingénierie système : un noyau et un shell x86 minimalistes en C++17 et NASM. Source, périmètre de fonctionnement et instructions de compilation publiées.",
  brand: "CitraOS",
  navSource: "source",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "Un noyau et un shell x86 minimalistes, sans système hôte",
  heroBody: "Noyau i686 écrit en C++17 et en assembleur NASM. Démarre depuis une image GRUB Multiboot sous QEMU, sans système d'exploitation hôte en dessous. QEMU est l'environnement vérifié pour cette version.",
  terminalLabel: "qemu - journal série",
  bootLog: [
    {
      kind: "prompt",
      text: "$ qemu-system-i386 -cdrom build/citra.iso"
    },
    {
      kind: "ok",
      text: "[CitraOS] Kernel starting..."
    },
    {
      kind: "ok",
      text: "[CitraOS] GDT: flat 3-entry table loaded (0x08 code, 0x10 data)"
    },
    {
      kind: "ok",
      text: "[CitraOS] IDT: 34 gates installed (0-31 exceptions, 32 timer, 33 keyboard)"
    },
    {
      kind: "ok",
      text: "[CitraOS] Created default signature database"
    },
    {
      kind: "ok",
      text: "[CitraOS] Boot complete!"
    },
    {
      kind: "ready",
      text: "[CitraOS] shell ready"
    }
  ],
  languageLabel: "Langue",
  aboutLabel: "01 - à propos",
  aboutHeading: "Qu'est-ce que CitraOS ?",
  aboutBody1: "CitraOS est un shell textuel qui s'exécute au-dessus d'un petit ensemble de services du noyau.",
  aboutBody2: "Le noyau, le passage de boot, l'allocateur de tas, le registre de callbacks, le système de fichiers en mémoire et le shell sont construits sur GRUB/Multiboot et une chaîne d'outils i686-elf standard.",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: "[kernel]\nname        = citra-os\narch        = i686\nlang        = c++17 + x86 asm\nboot        = multiboot (grub)\ngdt         = flat 3-entry (null, ring-0 code, ring-0 data)\nidt         = 34 gates (0-31 exceptions, 32 timer, 33 keyboard)\ndisplay     = vga text 80x25\nheap        = 64 kb\ntasks       = 16 callbacks (no context switch)\nfs          = flat in-memory\nsecurity    = byte-pattern scanner\nshell       = 15 commands\nlicense     = mit",
  featuresLabel: "02 - fonctionnalités",
  featuresHeading: "Ce qui est implémenté",
  featuresBody: "",
  features: [
    {
      title: "Entrée bare-metal",
      description: "Transfert GRUB Multiboot. boot.asm charge une GDT plate à trois descripteurs (nul, code ring 0, données ring 0), prépare la pile et appelle kernel_main."
    },
    {
      title: "Interruptions",
      description: "Des portes pour les exceptions CPU 0-31, le PIT à 100 Hz (32) et le clavier (33), avec un écran de panique et un arrêt. Les portes 34-255 ne sont pas présentes."
    },
    {
      title: "Clavier et affichage",
      description: "Le jeu de codes PS/2 1 traduit sur IRQ 1, et une sortie texte VGA 80x25 directe en 16 couleurs."
    },
    {
      title: "Allocateur de tas",
      description: "Un allocateur bitmap de 64 Ko : 1 024 blocs fixes de 64 octets avec allocation et libération explicites."
    },
    {
      title: "Tâches de rappel",
      description: "Un registre de 16 rappels. Un rappel s'exécute jusqu'au bout lorsque le shell le distribue ; ni pile par tâche, ni changement de contexte, ni préemption, ni priorité."
    },
    {
      title: "Système de fichiers en mémoire",
      description: "Une table plate de 64 fichiers, noms de 32 caractères et 4 Ko chacun. Pas de répertoires, pas de pilote disque, pas de persistance."
    },
    {
      title: "Analyseur de signatures",
      description: "Compare des motifs d'octets hexadécimaux au contenu des fichiers et met en quarantaine en renommant. Correspondance de motifs seulement ; aucune isolation."
    },
    {
      title: "Shell interactif",
      description: "15 commandes intégrées pour la mémoire, les tâches, les fichiers, l'analyseur et le redémarrage."
    }
  ],
  specsLabel: "03 - pile technique",
  specsHeading: "Spécifications du système",
  specs: [
    {
      key: "Architecture",
      value: "x86 (i686)"
    },
    {
      key: "Langage",
      value: "C++17 + assembleur NASM"
    },
    {
      key: "Affichage",
      value: "Mode texte VGA 80x25"
    },
    {
      key: "Mémoire",
      value: "Tas de 64 Ko"
    },
    {
      key: "Tâches",
      value: "16 rappels (sans changement de contexte)"
    },
    {
      key: "Système de fichiers",
      value: "Plat, en mémoire"
    },
    {
      key: "Shell",
      value: "15 commandes"
    },
    {
      key: "Source",
      value: "3 205 lignes / 30 fichiers"
    },
    {
      key: "Licence",
      value: "MIT"
    }
  ],
  scannerLabel: "04 - portée de l'analyseur",
  scannerHeading: "Ce que fait l'analyseur de signatures",
  scannerBody: "C'est un comparateur de motifs d'octets à l'intérieur du noyau, pas un antivirus. Il lit les fichiers du système de fichiers en mémoire, cherche des motifs d'octets hexadécimaux chargés depuis un fichier de signatures en texte, et signale la première correspondance. La quarantaine renomme le fichier, tandis que le moniteur est un callback qui relance l'analyse quand il est déclenché.",
  scannerPoints: [
    "Analyse : le contenu des fichiers du système en mémoire, par tampons de 4 096 octets.",
    "Signatures : lignes Name|HexPattern|Severity de signatures.db, quatre exemples par défaut.",
    "Signale : la première signature correspondante, son décalage et sa sévérité (LOW à CRITICAL).",
    "Hors périmètre : isolation, séparation des privilèges, bac à sable, protection mémoire et journal d'audit durable."
  ],
  evidenceLabel: "05 - preuves",
  evidenceHeading: "Vérifié dans QEMU",
  evidenceBody: "",
  evidenceCaption: "Artefacts : citra.bin 44 088 octets ; citra.iso 5 111 808 octets.",
  evidenceNote: "",
  scopeLabel: "06 - périmètre de fonctionnement",
  scopeHeading: "Ce que couvre cette version",
  scopeBody: "Cette version implémente un noyau et un shell ciblés. Chaque élément ci-dessous indique ce qui est inclus et ce qui est hors périmètre.",
  scope: [
    "Registre de tâches de rappel : jusqu'à 16 rappels s'exécutent jusqu'au bout lorsque le shell les distribue. Piles par tâche, changement de contexte, préemption et priorité sont hors périmètre.",
    "Modèle mémoire ring 0 : tout s'exécute en ring 0. Pagination, mémoire virtuelle, mode utilisateur et frontière syscall sont hors périmètre.",
    "Système de fichiers plat en mémoire : 64 fichiers, noms de 32 caractères et 4 Ko chacun ; répertoires, pilotes de disque et persistance sont hors périmètre, les données repartent donc de zéro au redémarrage.",
    "Tas de 64 Ko : 1 024 blocs fixes de 64 octets ; une requête jusqu'à 64 octets consomme un bloc, et les requêtes plus grandes sont hors périmètre.",
    "Plateforme : un seul cœur et mode texte VGA 80x25. SMP, APIC, ACPI, graphismes framebuffer et réseau sont hors périmètre.",
    "Analyseur de signatures : correspondance de motifs d'octets avec le contenu des fichiers, avec quatre signatures d'exemple ; isolation, séparation des privilèges, bac à sable et qualité de détection sont hors périmètre.",
    "IDT : les portes 0-33 sont renseignées ; les portes 34-255 sont hors périmètre.",
    "Vérification : un test de fumée de démarrage et de shell sous QEMU plus 24 tests hôtes couvrant l'allocateur, le système de fichiers en mémoire, le registre de tâches callback et les assistants purs de l'analyseur. Les tests unitaires du GDT, de l'IDT, des stubs d'interruption, de l'écran et de l'intégration du shell en direct, ainsi que la validation matérielle physique, sont hors périmètre pour cette version."
  ],
  roadmapLabel: "07 - feuille de route",
  roadmapHeading: "Feuille de route",
  roadmapBody: "",
  roadmap: [],
  releaseLabel: "08 - version",
  releaseHeading: "v0.1.1",
  releaseBody: "",
  releaseTagLabel: "étiquette",
  releaseCommitLabel: "commit",
  releaseLink: "Lire la source à cette étiquette",
  ctaLabel: "09 - version",
  ctaHeading: "Lire le source",
  ctaBody: "Le dépôt contient les instructions de compilation, le périmètre de fonctionnement et la référence des commandes du shell dans le README.",
  ctaPrimary: "Contacter l'auteur",
  ctaSecondary: "Référence des commandes",
  footerLeft: "$ CitraOs - by Andrew Aliela",
  footerRight: "MIT · c++17 · x86 asm · i686",
  disclaimer: "Non affilié à l'émulateur Citra. La ressemblance des noms est fortuite."
};

const es: Dictionary = {
  metaTitle: "CitraOS - Núcleo y shell i686 minimalistas",
  metaDescription: "CitraOS es un proyecto independiente de ingeniería de sistemas: un núcleo y un shell x86 minimalistas en C++17 y NASM. Código, alcance de funcionamiento e instrucciones de compilación publicados.",
  brand: "CitraOS",
  navSource: "código",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "Un núcleo y un shell x86 minimalistas, sin sistema anfitrión",
  heroBody: "Núcleo i686 escrito en C++17 y ensamblador NASM. Arranca desde una imagen GRUB Multiboot bajo QEMU, sin sistema operativo anfitrión debajo. QEMU es el entorno verificado para esta versión.",
  terminalLabel: "qemu - registro serie",
  bootLog: [
    {
      kind: "prompt",
      text: "$ qemu-system-i386 -cdrom build/citra.iso"
    },
    {
      kind: "ok",
      text: "[CitraOS] Kernel starting..."
    },
    {
      kind: "ok",
      text: "[CitraOS] GDT: flat 3-entry table loaded (0x08 code, 0x10 data)"
    },
    {
      kind: "ok",
      text: "[CitraOS] IDT: 34 gates installed (0-31 exceptions, 32 timer, 33 keyboard)"
    },
    {
      kind: "ok",
      text: "[CitraOS] Created default signature database"
    },
    {
      kind: "ok",
      text: "[CitraOS] Boot complete!"
    },
    {
      kind: "ready",
      text: "[CitraOS] shell ready"
    }
  ],
  languageLabel: "Idioma",
  aboutLabel: "01 - acerca de",
  aboutHeading: "¿Qué es CitraOS?",
  aboutBody1: "CitraOS es un shell de texto que se ejecuta sobre un pequeño conjunto de servicios del núcleo.",
  aboutBody2: "El núcleo, el traspaso de arranque, el asignador de heap, el registro de callbacks, el sistema de archivos en memoria y el shell se construyen sobre GRUB/Multiboot y una cadena de herramientas i686-elf estándar.",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: "[kernel]\nname        = citra-os\narch        = i686\nlang        = c++17 + x86 asm\nboot        = multiboot (grub)\ngdt         = flat 3-entry (null, ring-0 code, ring-0 data)\nidt         = 34 gates (0-31 exceptions, 32 timer, 33 keyboard)\ndisplay     = vga text 80x25\nheap        = 64 kb\ntasks       = 16 callbacks (no context switch)\nfs          = flat in-memory\nsecurity    = byte-pattern scanner\nshell       = 15 commands\nlicense     = mit",
  featuresLabel: "02 - características",
  featuresHeading: "Lo que está implementado",
  featuresBody: "",
  features: [
    {
      title: "Entrada bare-metal",
      description: "Entrega GRUB Multiboot. boot.asm carga una GDT plana de tres descriptores (nulo, código ring 0, datos ring 0), prepara la pila y llama a kernel_main."
    },
    {
      title: "Interrupciones",
      description: "Puertas para las excepciones de CPU 0-31, el PIT a 100 Hz (32) y el teclado (33), con pantalla de pánico y parada. Las puertas 34-255 no están presentes."
    },
    {
      title: "Teclado y pantalla",
      description: "El conjunto de códigos PS/2 1 traducido en IRQ 1, y salida de texto VGA 80x25 directa en 16 colores."
    },
    {
      title: "Asignador de montón",
      description: "Un asignador de mapa de bits de 64 KB: 1.024 bloques fijos de 64 bytes con reserva y liberación explícitas."
    },
    {
      title: "Tareas de callback",
      description: "Un registro de 16 callbacks. Un callback se ejecuta hasta el final cuando el shell lo despacha; sin pilas por tarea, cambio de contexto, apropiación ni prioridad."
    },
    {
      title: "Sistema de archivos en memoria",
      description: "Una tabla plana de 64 archivos, nombres de 32 caracteres y 4 KB cada uno. Sin directorios, sin controlador de disco, sin persistencia."
    },
    {
      title: "Escáner de firmas",
      description: "Compara patrones de bytes hexadecimales con el contenido de los archivos y pone en cuarentena renombrando. Solo coincidencia de patrones; sin aislamiento."
    },
    {
      title: "Shell interactivo",
      description: "15 comandos integrados para memoria, tareas, archivos, el escáner y reinicio."
    }
  ],
  specsLabel: "03 - pila tecnológica",
  specsHeading: "Especificaciones del sistema",
  specs: [
    {
      key: "Arquitectura",
      value: "x86 (i686)"
    },
    {
      key: "Lenguaje",
      value: "C++17 + ensamblador NASM"
    },
    {
      key: "Pantalla",
      value: "Modo texto VGA 80x25"
    },
    {
      key: "Memoria",
      value: "Montón de 64 KB"
    },
    {
      key: "Tareas",
      value: "16 callbacks (sin cambio de contexto)"
    },
    {
      key: "Sistema de archivos",
      value: "Plano, en memoria"
    },
    {
      key: "Shell",
      value: "15 comandos"
    },
    {
      key: "Código",
      value: "3.205 líneas / 30 archivos"
    },
    {
      key: "Licencia",
      value: "MIT"
    }
  ],
  scannerLabel: "04 - alcance del escáner",
  scannerHeading: "Qué hace el escáner de firmas",
  scannerBody: "Es un comparador de patrones de bytes dentro del núcleo, no un antivirus. Lee archivos del sistema de archivos en memoria, busca patrones de bytes hexadecimales cargados desde un archivo de firmas en texto y reporta la primera coincidencia. La cuarentena renombra el archivo, mientras que el monitor es un callback que reanaliza cuando se despacha.",
  scannerPoints: [
    "Escanea: el contenido de los archivos del sistema en memoria, en búferes de 4.096 bytes.",
    "Firmas: líneas Name|HexPattern|Severity de signatures.db, cuatro ejemplos por defecto.",
    "Reporta: la primera firma coincidente, su desplazamiento y su severidad (LOW a CRITICAL).",
    "Fuera de alcance: aislamiento, separación de privilegios, sandbox, protección de memoria y registro de auditoría duradero."
  ],
  evidenceLabel: "05 - evidencia",
  evidenceHeading: "Verificado en QEMU",
  evidenceBody: "",
  evidenceCaption: "Artefactos: citra.bin 44.088 bytes; citra.iso 5.111.808 bytes.",
  evidenceNote: "",
  scopeLabel: "06 - alcance de funcionamiento",
  scopeHeading: "Qué cubre esta versión",
  scopeBody: "Esta versión implementa un núcleo y un shell acotados. Cada elemento siguiente indica lo incluido y lo que queda fuera de alcance.",
  scope: [
    "Registro de tareas de callback: hasta 16 callbacks se ejecutan hasta el final cuando el shell los despacha. Pilas por tarea, cambio de contexto, apropiación y prioridad quedan fuera de alcance.",
    "Modelo de memoria en ring 0: todo se ejecuta en ring 0. Paginación, memoria virtual, modo usuario y frontera de syscall quedan fuera de alcance.",
    "Sistema de archivos plano en memoria: 64 archivos, nombres de 32 caracteres y 4 KB cada uno; directorios, controladores de disco y persistencia quedan fuera de alcance, por lo que los datos se reinician al reiniciar.",
    "Montón de 64 KB: 1.024 bloques fijos de 64 bytes; una solicitud de hasta 64 bytes consume un bloque y las solicitudes mayores quedan fuera de alcance.",
    "Plataforma: un solo núcleo y modo texto VGA 80x25. SMP, APIC, ACPI, gráficos framebuffer y red quedan fuera de alcance.",
    "Escáner de firmas: coincidencia de patrones de bytes con el contenido de los archivos y cuatro firmas de ejemplo; aislamiento, separación de privilegios, sandbox y calidad de detección quedan fuera de alcance.",
    "IDT: las puertas 0-33 están pobladas; las puertas 34-255 quedan fuera de alcance.",
    "Verificación: una prueba de humo de arranque y shell en QEMU más 24 pruebas de host que cubren el asignador, el sistema de archivos en memoria, el registro de tareas callback y los ayudantes puros del escáner. Las pruebas unitarias del GDT, la IDT, los stubs de interrupción, la pantalla y la integración del shell en vivo, y la validación de hardware físico, quedan fuera de alcance en esta versión."
  ],
  roadmapLabel: "07 - hoja de ruta",
  roadmapHeading: "Hoja de ruta",
  roadmapBody: "",
  roadmap: [],
  releaseLabel: "08 - versión",
  releaseHeading: "v0.1.1",
  releaseBody: "",
  releaseTagLabel: "etiqueta",
  releaseCommitLabel: "commit",
  releaseLink: "Leer el código en esta etiqueta",
  ctaLabel: "09 - código",
  ctaHeading: "Lee el código",
  ctaBody: "El repositorio contiene instrucciones de compilación, alcance de funcionamiento y la referencia de comandos del shell en el README.",
  ctaPrimary: "Contactar con el autor",
  ctaSecondary: "Referencia de comandos",
  footerLeft: "$ CitraOs - by Andrew Aliela",
  footerRight: "MIT · c++17 · x86 asm · i686",
  disclaimer: "No está afiliado al emulador Citra. La similitud del nombre es casual."
};

const de: Dictionary = {
  metaTitle: "CitraOS - Minimaler i686-Kernel und Shell",
  metaDescription: "CitraOS ist ein unabhängiges Systemtechnik-Projekt: ein minimaler freistehender x86-Kernel und eine Shell in C++17 und NASM. Quellcode, Betriebsumfang und Bauanleitung sind veröffentlicht.",
  brand: "CitraOS",
  navSource: "Quellcode",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "Ein minimaler freistehender x86-Kernel und eine Shell",
  heroBody: "i686-Kernel in C++17 und NASM-Assembler. Startet aus einem GRUB-Multiboot-Image unter QEMU, ohne hostendes Betriebssystem darunter. QEMU ist die verifizierte Laufzeitumgebung für dieses Release.",
  terminalLabel: "qemu - serielles Protokoll",
  bootLog: [
    {
      kind: "prompt",
      text: "$ qemu-system-i386 -cdrom build/citra.iso"
    },
    {
      kind: "ok",
      text: "[CitraOS] Kernel starting..."
    },
    {
      kind: "ok",
      text: "[CitraOS] GDT: flat 3-entry table loaded (0x08 code, 0x10 data)"
    },
    {
      kind: "ok",
      text: "[CitraOS] IDT: 34 gates installed (0-31 exceptions, 32 timer, 33 keyboard)"
    },
    {
      kind: "ok",
      text: "[CitraOS] Created default signature database"
    },
    {
      kind: "ok",
      text: "[CitraOS] Boot complete!"
    },
    {
      kind: "ready",
      text: "[CitraOS] shell ready"
    }
  ],
  languageLabel: "Sprache",
  aboutLabel: "01 - über",
  aboutHeading: "Was ist CitraOS?",
  aboutBody1: "CitraOS ist eine Text-Shell, die über einer kleinen Menge von Kernel-Diensten läuft.",
  aboutBody2: "Kernel, Boot-Übergabe, Heap-Allocator, Callback-Register, In-Memory-Dateisystem und Shell bauen auf GRUB/Multiboot und einer Standard-i686-elf-Toolchain auf.",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: "[kernel]\nname        = citra-os\narch        = i686\nlang        = c++17 + x86 asm\nboot        = multiboot (grub)\ngdt         = flat 3-entry (null, ring-0 code, ring-0 data)\nidt         = 34 gates (0-31 exceptions, 32 timer, 33 keyboard)\ndisplay     = vga text 80x25\nheap        = 64 kb\ntasks       = 16 callbacks (no context switch)\nfs          = flat in-memory\nsecurity    = byte-pattern scanner\nshell       = 15 commands\nlicense     = mit",
  featuresLabel: "02 - funktionen",
  featuresHeading: "Was implementiert ist",
  featuresBody: "",
  features: [
    {
      title: "Bare-Metal-Einstieg",
      description: "GRUB-Multiboot-Übergabe. boot.asm lädt eine flache GDT mit drei Deskriptoren (Null, Ring-0-Code, Ring-0-Daten), richtet den Stack ein und ruft kernel_main auf."
    },
    {
      title: "Interrupts",
      description: "Gates für CPU-Ausnahmen 0-31, den 100-Hz-PIT (32) und die Tastatur (33), mit Panikbildschirm und Halt. Die Gates 34-255 sind nicht belegt."
    },
    {
      title: "Tastatur und Anzeige",
      description: "PS/2-Scan-Code-Set 1 auf IRQ 1 übersetzt, und direkte VGA-Textausgabe 80x25 mit 16 Farben."
    },
    {
      title: "Heap-Allocator",
      description: "Ein 64-KB-Bitmap-Allocator: 1.024 feste Blöcke zu 64 Byte mit explizitem Belegen und Freigeben."
    },
    {
      title: "Callback-Aufgaben",
      description: "Ein Register mit 16 Callbacks. Ein Callback läuft vollständig, wenn die Shell ihn ausführt; keine Stacks pro Aufgabe, kein Kontextwechsel, keine Präemption, keine Priorität."
    },
    {
      title: "Dateisystem im Speicher",
      description: "Eine flache Tabelle mit 64 Dateien, 32-Zeichen-Namen und je 4 KB. Keine Verzeichnisse, kein Festplattentreiber, keine Persistenz."
    },
    {
      title: "Signatur-Scanner",
      description: "Vergleicht Hex-Byte-Muster mit Dateiinhalten und quarantäniert durch Umbenennen. Nur Musterabgleich; keine Isolation."
    },
    {
      title: "Interaktive Shell",
      description: "15 eingebaute Befehle für Speicher, Aufgaben, Dateien, den Scanner und Neustart."
    }
  ],
  specsLabel: "03 - technik-stack",
  specsHeading: "Systemspezifikationen",
  specs: [
    {
      key: "Architektur",
      value: "x86 (i686)"
    },
    {
      key: "Sprache",
      value: "C++17 + NASM-Assembler"
    },
    {
      key: "Anzeige",
      value: "VGA-Textmodus 80x25"
    },
    {
      key: "Speicher",
      value: "64-KB-Heap"
    },
    {
      key: "Aufgaben",
      value: "16 Callbacks (kein Kontextwechsel)"
    },
    {
      key: "Dateisystem",
      value: "Flach, im Speicher"
    },
    {
      key: "Shell",
      value: "15 Befehle"
    },
    {
      key: "Quellcode",
      value: "3.205 Zeilen / 30 Dateien"
    },
    {
      key: "Lizenz",
      value: "MIT"
    }
  ],
  scannerLabel: "04 - Umfang des Scanners",
  scannerHeading: "Was der Signatur-Scanner tut",
  scannerBody: "Es ist ein Byte-Muster-Abgleich im Kernel, kein Antivirus. Es liest Dateien aus dem In-Memory-Dateisystem, sucht nach Hex-Byte-Mustern aus einer Textdatei mit Signaturen und meldet den ersten Treffer. Quarantäne benennt die Datei um, während der Monitor ein Callback ist, der bei Auslösung erneut prüft.",
  scannerPoints: [
    "Scannt: Dateiinhalte im Speicher-Dateisystem, in 4.096-Byte-Puffern.",
    "Signaturen: Name|HexPattern|Severity-Zeilen aus signatures.db, standardmäßig vier Beispiele.",
    "Meldet: erste passende Signatur, Offset und Schweregrad (LOW bis CRITICAL).",
    "Außerhalb des Umfangs: Isolation, Privilegientrennung, Sandbox, Speicherschutz und dauerhaftes Auditprotokoll."
  ],
  evidenceLabel: "05 - Nachweis",
  evidenceHeading: "In QEMU verifiziert",
  evidenceBody: "",
  evidenceCaption: "Artefakte: citra.bin 44.088 Byte; citra.iso 5.111.808 Byte.",
  evidenceNote: "",
  scopeLabel: "06 - Betriebsumfang",
  scopeHeading: "Was dieses Release umfasst",
  scopeBody: "Dieses Release implementiert einen fokussierten Kernel und eine Shell. Jeder Punkt unten nennt, was enthalten und was außerhalb des Umfangs ist.",
  scope: [
    "Callback-Task-Register: bis zu 16 Callbacks laufen vollständig, wenn die Shell sie ausführt. Stacks pro Aufgabe, Kontextwechsel, Präemption und Priorität liegen außerhalb des Umfangs.",
    "Ring-0-Speichermodell: alles läuft in Ring 0. Paging, virtueller Speicher, Usermode und Syscall-Grenze liegen außerhalb des Umfangs.",
    "Flaches Dateisystem im Speicher: 64 Dateien mit 32-Zeichen-Namen und je 4 KB; Verzeichnisse, Festplattentreiber und Persistenz liegen außerhalb des Umfangs, daher werden Daten beim Neustart zurückgesetzt.",
    "64-KB-Heap: 1.024 feste Blöcke zu 64 Byte; eine Anfrage bis 64 Byte belegt einen Block, größere Anfragen liegen außerhalb des Umfangs.",
    "Plattform: ein Kern und VGA-Textmodus 80x25. SMP, APIC, ACPI, Framebuffer-Grafik und Netzwerk liegen außerhalb des Umfangs.",
    "Signatur-Scanner: Byte-Musterabgleich mit Dateiinhalten und vier Beispielsignaturen; Isolation, Privilegientrennung, Sandbox und Erkennungsqualität liegen außerhalb des Umfangs.",
    "IDT: Gates 0-33 sind belegt; Gates 34-255 liegen außerhalb des Umfangs.",
    "Verifikation: ein QEMU-Smoke-Test für Boot und Shell sowie 24 Host-Tests für Allocator, In-Memory-Dateisystem, Callback-Task-Register und reine Scanner-Helfer. Unit-Tests für GDT, IDT, Interrupt-Stubs, Bildschirm und Live-Shell-Integration sowie physische Hardware-Validierung liegen bei diesem Release außerhalb des Umfangs."
  ],
  roadmapLabel: "07 - roadmap",
  roadmapHeading: "Roadmap",
  roadmapBody: "",
  roadmap: [],
  releaseLabel: "08 - version",
  releaseHeading: "v0.1.1",
  releaseBody: "",
  releaseTagLabel: "Tag",
  releaseCommitLabel: "Commit",
  releaseLink: "Quellcode an diesem Tag lesen",
  ctaLabel: "09 - quellcode",
  ctaHeading: "Den Quellcode lesen",
  ctaBody: "Das Repository enthält Bauanleitungen, Betriebsumfang und die Shell-Befehlsreferenz im README.",
  ctaPrimary: "Kontakt aufnehmen",
  ctaSecondary: "Shell-Befehlsreferenz",
  footerLeft: "$ CitraOs - by Andrew Aliela",
  footerRight: "MIT · c++17 · x86 asm · i686",
  disclaimer: "Nicht mit dem Citra-Emulator verbunden. Die Namensähnlichkeit ist zufällig."
};

const ja: Dictionary = {
  metaTitle: "CitraOS - 最小限のi686カーネルとシェル",
  metaDescription: "CitraOSは独立したシステムエンジニアリングプロジェクトです。C++17とNASMで書かれた最小限のx86カーネルとシェル。ソース、動作範囲、ビルド手順を公開しています。",
  brand: "CitraOS",
  navSource: "ソース",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "最小限のx86カーネルとシェル",
  heroBody: "C++17 と NASM アセンブリで書いた i686 カーネル。QEMU 上の GRUB Multiboot イメージから起動し、下にホスト OS はありません。このリリースで検証済みの実行環境は QEMU です。",
  terminalLabel: "qemu - シリアルログ",
  bootLog: [
    {
      kind: "prompt",
      text: "$ qemu-system-i386 -cdrom build/citra.iso"
    },
    {
      kind: "ok",
      text: "[CitraOS] Kernel starting..."
    },
    {
      kind: "ok",
      text: "[CitraOS] GDT: flat 3-entry table loaded (0x08 code, 0x10 data)"
    },
    {
      kind: "ok",
      text: "[CitraOS] IDT: 34 gates installed (0-31 exceptions, 32 timer, 33 keyboard)"
    },
    {
      kind: "ok",
      text: "[CitraOS] Created default signature database"
    },
    {
      kind: "ok",
      text: "[CitraOS] Boot complete!"
    },
    {
      kind: "ready",
      text: "[CitraOS] shell ready"
    }
  ],
  languageLabel: "言語",
  aboutLabel: "01 - 概要",
  aboutHeading: "CitraOSとは？",
  aboutBody1: "CitraOS は、少数のカーネル機能の上で動くテキストシェルです。",
  aboutBody2: "カーネル、ブートハンドオフ、ヒープアロケーター、コールバックレジストリ、メモリ内ファイルシステム、シェルは、GRUB/Multiboot と標準的な i686-elf クロスコンパイラツールチェーン上に構築されています。",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: "[kernel]\nname        = citra-os\narch        = i686\nlang        = c++17 + x86 asm\nboot        = multiboot (grub)\ngdt         = flat 3-entry (null, ring-0 code, ring-0 data)\nidt         = 34 gates (0-31 exceptions, 32 timer, 33 keyboard)\ndisplay     = vga text 80x25\nheap        = 64 kb\ntasks       = 16 callbacks (no context switch)\nfs          = flat in-memory\nsecurity    = byte-pattern scanner\nshell       = 15 commands\nlicense     = mit",
  featuresLabel: "02 - 機能",
  featuresHeading: "実装されているもの",
  featuresBody: "",
  features: [
    {
      title: "ベアメタル起動",
      description: "GRUB Multibootの引き渡し。boot.asmが3つのディスクリプタ（null、リング0コード、リング0データ）からなるフラットGDTを読み込み、スタックを用意してkernel_mainを呼びます。"
    },
    {
      title: "割り込み",
      description: "CPU例外0-31、100 HzのPIT（32）、キーボード（33）のゲート。パニック画面と停止を備えます。ゲート34-255は未設定です。"
    },
    {
      title: "キーボードと表示",
      description: "IRQ 1でPS/2スキャンコードセット1を変換し、16色のVGAテキストを80x25で直接出力します。"
    },
    {
      title: "ヒープアロケータ",
      description: "64 KBのビットマップアロケータ。64バイト固定ブロック1,024個を明示的に確保・解放します。"
    },
    {
      title: "コールバックタスク",
      description: "16個のコールバックのレジストリ。シェルがディスパッチするとコールバックが最後まで実行されます。タスクごとのスタック、コンテキスト切り替え、プリエンプション、優先度はありません。"
    },
    {
      title: "メモリ内ファイルシステム",
      description: "64ファイル、32文字の名前、各4 KBのフラットなテーブル。ディレクトリ、ディスクドライバ、永続化はありません。"
    },
    {
      title: "シグネチャスキャナ",
      description: "16進バイトパターンをファイル内容と照合し、名前変更で隔離します。パターン照合のみで、分離は行いません。"
    },
    {
      title: "対話型シェル",
      description: "メモリ、タスク、ファイル、スキャナ、再起動のための15個の組み込みコマンド。"
    }
  ],
  specsLabel: "03 - 技術スタック",
  specsHeading: "システム仕様",
  specs: [
    {
      key: "アーキテクチャ",
      value: "x86 (i686)"
    },
    {
      key: "言語",
      value: "C++17 + NASMアセンブリ"
    },
    {
      key: "表示",
      value: "VGAテキストモード 80x25"
    },
    {
      key: "メモリ",
      value: "64 KBヒープ"
    },
    {
      key: "タスク",
      value: "16コールバック（コンテキスト切り替えなし）"
    },
    {
      key: "ファイルシステム",
      value: "フラット、メモリ内"
    },
    {
      key: "シェル",
      value: "15コマンド"
    },
    {
      key: "ソース",
      value: "3,205行 / 30ファイル"
    },
    {
      key: "ライセンス",
      value: "MIT"
    }
  ],
  scannerLabel: "04 - スキャナの範囲",
  scannerHeading: "シグネチャスキャナが行うこと",
  scannerBody: "カーネル内のバイトパターン照合であり、アンチウイルスではありません。メモリ内ファイルシステムのファイルを読み、テキストの署名ファイルから読み込んだ 16 進バイトパターンを検索し、最初の一致を報告します。隔離はファイル名を変更し、監視は呼び出されたときに再検査するコールバックです。",
  scannerPoints: [
    "スキャン対象：メモリ内ファイルシステムのファイル内容、4,096バイトのバッファ単位。",
    "シグネチャ：signatures.dbのName|HexPattern|Severity行。既定では4件の例。",
    "報告：最初に一致したシグネチャ、オフセット、重大度（LOW〜CRITICAL）。",
    "対象外：分離、特権分離、サンドボックス、メモリ保護、永続的な監査ログ。"
  ],
  evidenceLabel: "05 - 証拠",
  evidenceHeading: "QEMUで検証済み",
  evidenceBody: "",
  evidenceCaption: "ビルド成果物：citra.bin 44,088バイト、citra.iso 5,111,808バイト。",
  evidenceNote: "",
  scopeLabel: "06 - 動作範囲",
  scopeHeading: "このリリースの対象範囲",
  scopeBody: "このリリースは、範囲を絞ったカーネルとシェルを実装しています。各項目に含まれるものと対象外のものを示します。",
  scope: [
    "コールバックタスクレジストリ：シェルがディスパッチすると最大16個のコールバックが最後まで実行されます。タスクごとのスタック、コンテキスト切り替え、プリエンプション、優先度は対象外です。",
    "リング0のメモリモデル：すべてリング0で動作します。ページング、仮想メモリ、ユーザーモード、syscall境界は対象外です。",
    "フラットなメモリ内ファイルシステム：64ファイル、32文字の名前、各4 KB。ディレクトリ、ディスクドライバ、永続化は対象外のため、再起動でデータは初期化されます。",
    "64 KBヒープ：64バイト固定ブロック1,024個。64バイトまでの要求は1ブロックを消費し、それ以上の要求は対象外です。",
    "プラットフォーム：シングルコア、VGAテキストモード80x25。SMP、APIC、ACPI、フレームバッファグラフィックス、ネットワークは対象外です。",
    "シグネチャスキャナ：ファイル内容に対するバイトパターン照合と4件の例示シグネチャ。分離、特権分離、サンドボックス、検出品質は対象外です。",
    "IDT：ゲート0-33は設定済み、ゲート34-255は対象外です。",
    "検証：QEMUでの起動とシェルのスモークテスト、およびアロケータ、メモリ内ファイルシステム、コールバックタスクレジストリ、スキャナの純粋ヘルパーを対象とする24件のホストテスト。GDT、IDT、割り込みスタブ、画面、ライブシェル統合の単体テストと実機ハードウェア検証は、このリリースでは対象外です。"
  ],
  roadmapLabel: "07 - ロードマップ",
  roadmapHeading: "ロードマップ",
  roadmapBody: "",
  roadmap: [],
  releaseLabel: "08 - リリース",
  releaseHeading: "v0.1.1",
  releaseBody: "",
  releaseTagLabel: "タグ",
  releaseCommitLabel: "コミット",
  releaseLink: "このタグのソースを読む",
  ctaLabel: "09 - ソース",
  ctaHeading: "ソースを読む",
  ctaBody: "リポジトリにはビルド手順、動作範囲、シェルコマンドのリファレンスが README にあります。",
  ctaPrimary: "著者に問い合わせる",
  ctaSecondary: "シェルコマンド一覧",
  footerLeft: "$ CitraOs - by Andrew Aliela",
  footerRight: "MIT · c++17 · x86 asm · i686",
  disclaimer: "Citraエミュレータとは無関係です。名前の類似は偶然です。"
};

const pt: Dictionary = {
  metaTitle: "CitraOS - Núcleo e shell i686 minimalistas",
  metaDescription: "CitraOS é um projeto independente de engenharia de sistemas: um núcleo e um shell x86 minimalistas em C++17 e NASM. Código, âmbito de funcionamento e instruções de compilação publicados.",
  brand: "CitraOS",
  navSource: "código",
  heroEyebrow: "$ boot citra-os",
  heroTitle: "Citra",
  heroTitleAccent: "OS",
  heroTagline: "Um núcleo e um shell x86 minimalistas, sem sistema anfitrião",
  heroBody: "Kernel i686 escrito em C++17 e assembly NASM. Arranca a partir de uma imagem GRUB Multiboot sob QEMU, sem sistema operativo anfitrião por baixo. O QEMU é o ambiente verificado para esta versão.",
  terminalLabel: "qemu - registro serial",
  bootLog: [
    {
      kind: "prompt",
      text: "$ qemu-system-i386 -cdrom build/citra.iso"
    },
    {
      kind: "ok",
      text: "[CitraOS] Kernel starting..."
    },
    {
      kind: "ok",
      text: "[CitraOS] GDT: flat 3-entry table loaded (0x08 code, 0x10 data)"
    },
    {
      kind: "ok",
      text: "[CitraOS] IDT: 34 gates installed (0-31 exceptions, 32 timer, 33 keyboard)"
    },
    {
      kind: "ok",
      text: "[CitraOS] Created default signature database"
    },
    {
      kind: "ok",
      text: "[CitraOS] Boot complete!"
    },
    {
      kind: "ready",
      text: "[CitraOS] shell ready"
    }
  ],
  languageLabel: "Idioma",
  aboutLabel: "01 - sobre",
  aboutHeading: "O que é o CitraOS?",
  aboutBody1: "A CitraOS é uma shell de texto que corre sobre um pequeno conjunto de serviços do kernel.",
  aboutBody2: "O kernel, a passagem de boot, o alocador de heap, o registo de callbacks, o sistema de ficheiros em memória e a shell são construídos sobre GRUB/Multiboot e uma toolchain i686-elf padrão.",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: "[kernel]\nname        = citra-os\narch        = i686\nlang        = c++17 + x86 asm\nboot        = multiboot (grub)\ngdt         = flat 3-entry (null, ring-0 code, ring-0 data)\nidt         = 34 gates (0-31 exceptions, 32 timer, 33 keyboard)\ndisplay     = vga text 80x25\nheap        = 64 kb\ntasks       = 16 callbacks (no context switch)\nfs          = flat in-memory\nsecurity    = byte-pattern scanner\nshell       = 15 commands\nlicense     = mit",
  featuresLabel: "02 - recursos",
  featuresHeading: "O que está implementado",
  featuresBody: "",
  features: [
    {
      title: "Entrada bare-metal",
      description: "Entrega GRUB Multiboot. boot.asm carrega uma GDT plana de três descritores (nulo, código ring 0, dados ring 0), prepara a pilha e chama kernel_main."
    },
    {
      title: "Interrupções",
      description: "Portas para as exceções de CPU 0-31, o PIT de 100 Hz (32) e o teclado (33), com tela de pânico e parada. As portas 34-255 não estão presentes."
    },
    {
      title: "Teclado e tela",
      description: "O conjunto de códigos PS/2 1 traduzido na IRQ 1, e saída de texto VGA 80x25 direta em 16 cores."
    },
    {
      title: "Alocador de heap",
      description: "Um alocador de bitmap de 64 KB: 1.024 blocos fixos de 64 bytes com alocação e liberação explícitas."
    },
    {
      title: "Tarefas de callback",
      description: "Um registro de 16 callbacks. Um callback executa até o fim quando o shell o despacha; sem pilhas por tarefa, troca de contexto, preempção ou prioridade."
    },
    {
      title: "Sistema de arquivos em memória",
      description: "Uma tabela plana de 64 arquivos, nomes de 32 caracteres e 4 KB cada. Sem diretórios, sem driver de disco, sem persistência."
    },
    {
      title: "Scanner de assinaturas",
      description: "Compara padrões de bytes hexadecimais com o conteúdo dos arquivos e coloca em quarentena renomeando. Apenas correspondência de padrões; sem isolamento."
    },
    {
      title: "Shell interativo",
      description: "15 comandos embutidos para memória, tarefas, arquivos, o scanner e reinicialização."
    }
  ],
  specsLabel: "03 - pilha tecnológica",
  specsHeading: "Especificações do sistema",
  specs: [
    {
      key: "Arquitetura",
      value: "x86 (i686)"
    },
    {
      key: "Linguagem",
      value: "C++17 + assembly NASM"
    },
    {
      key: "Exibição",
      value: "Modo texto VGA 80x25"
    },
    {
      key: "Memória",
      value: "Heap de 64 KB"
    },
    {
      key: "Tarefas",
      value: "16 callbacks (sem troca de contexto)"
    },
    {
      key: "Sistema de arquivos",
      value: "Plano, em memória"
    },
    {
      key: "Shell",
      value: "15 comandos"
    },
    {
      key: "Código",
      value: "3.205 linhas / 30 arquivos"
    },
    {
      key: "Licença",
      value: "MIT"
    }
  ],
  scannerLabel: "04 - escopo do scanner",
  scannerHeading: "O que o scanner de assinaturas faz",
  scannerBody: "É um comparador de padrões de bytes dentro do kernel, não um antivírus. Lê ficheiros do sistema de ficheiros em memória, procura padrões de bytes hexadecimais carregados de um ficheiro de assinaturas em texto e reporta a primeira correspondência. A quarentena renomeia o ficheiro, enquanto o monitor é um callback que reanalisa quando é despachado.",
  scannerPoints: [
    "Examina: o conteúdo dos arquivos do sistema em memória, em buffers de 4.096 bytes.",
    "Assinaturas: linhas Name|HexPattern|Severity de signatures.db, quatro exemplos por padrão.",
    "Reporta: a primeira assinatura correspondente, o deslocamento e a severidade (LOW a CRITICAL).",
    "Fora do âmbito: isolamento, separação de privilégios, sandbox, proteção de memória e registo de auditoria durável."
  ],
  evidenceLabel: "05 - evidência",
  evidenceHeading: "Verificado no QEMU",
  evidenceBody: "",
  evidenceCaption: "Artefatos: citra.bin 44.088 bytes; citra.iso 5.111.808 bytes.",
  evidenceNote: "",
  scopeLabel: "06 - âmbito de funcionamento",
  scopeHeading: "O que esta versão cobre",
  scopeBody: "Esta versão implementa um núcleo e uma shell focados. Cada item abaixo indica o que está incluído e o que está fora do âmbito.",
  scope: [
    "Registo de tarefas de callback: até 16 callbacks executam até ao fim quando a shell os despacha. Pilhas por tarefa, troca de contexto, preempção e prioridade estão fora do âmbito.",
    "Modelo de memória ring 0: tudo corre em ring 0. Paginação, memória virtual, modo utilizador e fronteira de syscall estão fora do âmbito.",
    "Sistema de ficheiros plano em memória: 64 ficheiros, nomes de 32 caracteres e 4 KB cada; diretórios, controladores de disco e persistência estão fora do âmbito, pelo que os dados são reiniciados ao reiniciar.",
    "Heap de 64 KB: 1.024 blocos fixos de 64 bytes; um pedido até 64 bytes consome um bloco e pedidos maiores estão fora do âmbito.",
    "Plataforma: um núcleo e modo texto VGA 80x25. SMP, APIC, ACPI, gráficos framebuffer e rede estão fora do âmbito.",
    "Scanner de assinaturas: correspondência de padrões de bytes com o conteúdo dos ficheiros e quatro assinaturas de exemplo; isolamento, separação de privilégios, sandbox e qualidade de deteção estão fora do âmbito.",
    "IDT: as portas 0-33 estão preenchidas; as portas 34-255 estão fora do âmbito.",
    "Verificação: um teste de fumo de arranque e shell no QEMU mais 24 testes de anfitrião que cobrem o alocador, o sistema de ficheiros em memória, o registo de tarefas callback e os auxiliares puros do scanner. Testes unitários do GDT, IDT, stubs de interrupção, ecrã e integração da shell ao vivo, bem como validação de hardware físico, estão fora do âmbito desta versão."
  ],
  roadmapLabel: "07 - roteiro",
  roadmapHeading: "Roteiro",
  roadmapBody: "",
  roadmap: [],
  releaseLabel: "08 - versão",
  releaseHeading: "v0.1.1",
  releaseBody: "",
  releaseTagLabel: "etiqueta",
  releaseCommitLabel: "commit",
  releaseLink: "Ler o código nesta etiqueta",
  ctaLabel: "09 - versão",
  ctaHeading: "Leia o código",
  ctaBody: "O repositório contém instruções de compilação, âmbito de funcionamento e a referência de comandos da shell no README.",
  ctaPrimary: "Contactar o autor",
  ctaSecondary: "Referência de comandos",
  footerLeft: "$ CitraOs - by Andrew Aliela",
  footerRight: "MIT · c++17 · x86 asm · i686",
  disclaimer: "Não é afiliado ao emulador Citra. A semelhança de nome é coincidência."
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
