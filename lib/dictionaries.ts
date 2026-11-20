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
  placeholderNotice: string;
};

/**
 * English is the reviewed source copy, carried over verbatim from the public
 * welcome surface. The source provides no translations, so the other locales
 * deliberately reuse the English source text and are marked as placeholders.
 */
export const reviewedLocales: Locale[] = ["en"];
export const placeholderLocales: Locale[] = ["sw", "fr", "es", "de", "ja", "pt"];

const PLACEHOLDER_NOTICE =
  "Placeholder translation — English source text is shown until a human review is supplied.";

const source: Dictionary = {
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
    { kind: "prompt", text: "$ qemu-system-i386 -kernel citra.bin" },
    { kind: "ok", text: "citra: multiboot handoff" },
    { kind: "ok", text: "citra: vga text mode 80x25" },
    { kind: "ok", text: "citra: idt - 256 gates" },
    { kind: "ok", text: "citra: heap allocator - 64 kb" },
    { kind: "ok", text: "citra: scheduler - 16 tasks" },
    { kind: "ok", text: "citra: in-memory filesystem" },
    { kind: "ok", text: "citra: security scanner armed" },
    { kind: "ready", text: "citra: shell ready - 14 commands" },
  ],
  aboutLabel: "01 - about",
  aboutHeading: "What is Citra OS?",
  aboutBody1:
    "Citra OS is a from-scratch, bare-metal operating system for x86 (i686) hardware. It boots directly on real machines or under QEMU with no underlying operating system. Every byte of the kernel, from the GRUB handoff to the interactive shell, is hand-written in C++17 and x86 assembly.",
  aboutBody2:
    "It is an open-source hobby project by Andrew Aliela, built to demonstrate the core concepts of operating systems: interrupts, memory management, multitasking, filesystems, and security. All of it fits in a few thousand lines of freestanding code.",
  configLabel: "arch.cfg",
  configArch: "i686",
  config: `[kernel]
name        = citra-os
arch        = i686
lang        = c++17 + x86 asm
boot        = multiboot (grub)
display     = vga text 80x25
heap        = 64 kb
tasks       = 16
fs          = in-memory inode
security    = signature scanner
shell       = 14 commands`,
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
  placeholderNotice: "",
};

function placeholder(): Dictionary {
  return { ...source, placeholderNotice: PLACEHOLDER_NOTICE };
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: source,
  sw: placeholder(),
  fr: placeholder(),
  es: placeholder(),
  de: placeholder(),
  ja: placeholder(),
  pt: placeholder(),
};

export function dictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
