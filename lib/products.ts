import type { StaticImageData } from "next/image";
import wirelessHeadphonesPro from "@/images/products/wireless-headphones-pro.jpg";
import usbcFastCharger from "@/images/products/usb-c-fast-charger.jpg";
import phoneScreenProtector from "@/images/products/phone-screen-protector.jpg";
import portablePowerBank from "@/images/products/portable-power-bank.jpg";
import cableOrganizerSet from "@/images/products/cable-organizer-set.jpg";

import bluetoothSpeakerMini from "@/images/products/bluetooth-speaker-mini.jpg";
import A9Pro from "@/images/products/A9-Airpod-Pro.png";
import JoyRom from "@/images/products/JoyRom.png";
import download from "@/images/products/download.jpeg";
import joyroom1 from "@/images/products/joyroom1.webp";
import joyroom2 from "@/images/products/joyroom2.webp";
import joyroom3 from "@/images/products/joyroom3.webp";
import A91 from "@/images/products/A9pro1.webp";
import A92 from "@/images/products/a9pro2.webp";
import A93 from "@/images/products/a9pro3.webp";
import simple1 from "@/images/products/apple-airpods-pro-2nd-generation-1.webp";
import simple2 from "@/images/products/apple-airpods-pro-2nd-generation-2.webp";
import simple3 from "@/images/products/apple-airpods-pro-2nd-generation-3.webp";
import twelve1 from "@/images/products/twelve.png";

import master1 from "@/images/products/master1.webp";
import master2 from "@/images/products/master2.webp";
import master3 from "@/images/products/master3.webp";

import Audionic1 from "@/images/products/Audionic1.webp";
import Audionic2 from "@/images/products/Audionic2.webp";
import Audionic3 from "@/images/products/Audionic3.webp";

import tone from "@/images/products/t9000one.png";
import ttwo from "@/images/products/t900two.png";
import tthree from "@/images/products/t900three.png";

import M36 from "@/images/products/M36.png";
import ultra from "@/images/products/ultra2.png";

import watch10 from "@/images/products/watch10.png";

import USB64 from "@/images/products/USB64.webp";
import USB1284 from "@/images/products/USB128_cleanup.jpg";

import Speaker1 from "@/images/products/miniSpeaker.jpg";

import UBL1 from "@/images/products/UBL-1.webp";
import UBL2 from "@/images/products/UBL-2.webp";
import UBL3 from "@/images/products/UBL-3.webp";
export interface Product {
  id: string;
  name: string;
  price: number;
  images: StaticImageData[];
  description: string;
  category: string;
  stock: number;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "Joyroom JR-TO3S Pro",
    price: 2999,
    images: [joyroom1, joyroom2, joyroom3],
    description:
      "Budget-friendly ANC earbuds featuring wireless charging, in-ear detection, and deep bass with Bluetooth 5.2.",
    category: "EarBuds",
    stock: 15,
    specs: [
      "13mm Dynamic Drivers",
      "Bluetooth 5.2",
      "In-Ear Detection",
      "Premium Sound",
    ],
  },
  {
    id: "12",
    name: "USB 128GB SAMSUNG",
    price: 2599,
    images: [USB1284],
    description:
      "Samsung 128GB USB 3.1 Bar Plus Flash Drive lets you experience high-speed USB 3.1 performance of up to 300MB/s which is faster than standard USB 2.0 drives.",
    category: "USB",
    stock: 5,
    specs: ["Durable", "High-Speed", "Secure Data Transfer"],
  },
  {
    id: "7",
    name: "T900 ultra2 Original",
    price: 1800,
    images: [ttwo, tthree, tone],
    description:
      "High defination and soft touch watch with amazing features and best battery timing",
    category: "Watches",
    stock: 7,
    specs: ["2.19 Infinite Display", "Wireless Charging", "Health Monitoring"],
  },
  {
    id: "2",
    name: "A9 AirPods Pro",
    price: 2499,
    images: [A91, A92, A93],
    description:
      "Innovative wireless earbuds featuring a smart touchscreen case, active noise cancellation, and premium high-fidelity sound.",
    category: "EarBuds",
    stock: 45,
    specs: [
      "Smart Touchscreen Case",
      "Long Battery Life",
      "ENC Microphone",
      "Active Noise Cancellation (ANC)",
    ],
  },
  {
    id: "3",
    name: "AirPods Pro 2nd Gen (Type-C)",
    price: 1799,
    images: [simple1, simple2, simple3],
    description:
      "Premium earbuds featuring USB-C convenience, next-level active noise cancellation, adaptive audio, and immersive spatial sound.",
    category: "EarBuds",
    stock: 120,
    specs: [
      "USB-C MagSafe Case",
      "Adaptive Audio",
      "Conversation Awareness",
      "IP54 Durability",
    ],
  },
  {
    id: "4",
    name: "AirPods Pro 2nd Gen With ANC",
    price: 2099,
    images: [twelve1, simple3],
    description:
      "Top-tier USB-C earbuds with double the noise cancellation, adaptive audio, and personalized spatial sound.",
    category: "EarBuds",
    stock: 32,
    specs: [
      "Dust & Water Resistant",
      "Universal USB-C Charging",
      "Personalized Spatial Audio",
      "Universal USB-C Charging",
    ],
  },
  {
    id: "5",
    name: "Best AirPods Pro 2nd Generation ANC 100% Master Copy",
    price: 2999,
    images: [master1, master2, master3],
    description:
      "Top-tier 1:1 replica featuring real Active Noise Cancellation, Type-C charging, and immersive spatial audio",
    category: "EarBuds",
    stock: 89,
    specs: [
      "Long Battery Backup",
      "True Active Noise Cancellation",
      "Seamless Pop-Up Pairing",
    ],
  },
  {
    id: "6",
    name: "Audionic AirBud 730",
    price: 4299,
    images: [Audionic1, Audionic2, Audionic3],
    description:
      "Feature-packed gaming earbuds offering Quad Mic ENC, 45ms low latency, and a massive 45-hour battery life",
    category: "EarBuds",
    stock: 28,
    specs: [
      "1 year warranty",
      "Quad Mic ENC",
      "Waterproof",
      "45ms Low Latency",
    ],
  },

  {
    id: "8",
    name: "M36 series 10 7+1",
    price: 2500,
    images: [M36],
    description: "Super watch with 7 straps new model new series.",
    category: "Watches",
    stock: 5,
    specs: ["Multi-Sport Modes", "Series 10 Design", "7+1 Gift Box"],
  },
  {
    id: "9",
    name: "Crown i60 ultra 2",
    price: 3000,
    images: [ultra],
    description:
      "Super scale watch with 7 straps include rolex and airpods high quality product",
    category: "Watches",
    stock: 9,
    specs: [
      "7-in-1 Strap Collection",
      "Free AirPods Included",
      "Bluetooth Calling",
    ],
  },

  {
    id: "10",
    name: " Watch 10 Apple logo org",
    price: 3900,
    images: [watch10],
    description:
      "Super Amooled high quality display series 10 clone All features working quality product",
    category: "Watches",
    stock: 9,
    specs: [
      "Original Look & Feel",
      "Smooth Performance",
      "All Features Working",
    ],
  },
  {
    id: "11",
    name: "USB 64GB SAMSUNG",
    price: 1799,
    images: [USB64],
    description:
      "Samsung - 64GB USB 3.1 Flash Drive - Durable, High-Speed, Metal Design for Secure Data Transfer - Best Quality",
    category: "USB",
    stock: 5,
    specs: ["Durable", "High-Speed", "Secure Data Transfer"],
  },
  {
    id: "13",
    name: "Bluetooth Wireless Speaker",
    price: 899,
    images: [UBL1, UBL2, UBL3],
    description:
      "Mini Bluetooth Wireless Speaker – Coin Size, Full Metal, Super Loud Sound",
    category: "Mini Speakers",
    stock: 5,
    specs: [
      " Compact & portable design",
      "Crystal-clear loud audio",
      "Durable metal finish",
    ],
  },
];

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: string) {
  return products.filter((p) => p.category === category);
}

export const categories = Array.from(new Set(products.map((p) => p.category)));
