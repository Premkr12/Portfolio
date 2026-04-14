import HeroImage from "/assets/hero-img.webp";

const Image = {
  HeroImage,
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/reactjs.png";
import Tools3 from "/assets/tools/nextjs.png";
import Tools4 from "/assets/tools/tailwind.png";
import Tools5 from "/assets/tools/java.png";
import Tools6 from "/assets/tools/js.png";
import Tools7 from "/assets/tools/nodejs.png";
import Tools8 from "/assets/tools/github.png";
import Tools9 from "/assets/tools/python.png";
import Tools10 from "/assets/tools/c++.png";
import Tools11 from "/assets/tools/c.png";
import Tools12 from "/assets/tools/html.png";
import Tools13 from "/assets/tools/css.png";
import Tools14 from "/assets/tools/mysql.png";
import Tools15 from "/assets/tools/aws.png";
import Tools16 from "/assets/tools/mongodb.png";
import Tools17 from "/assets/tools/redis.png";


export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "React JS",
    ket: "Framework",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools3,
    nama: "Next JS",
    ket: "Framework",
    dad: "300",
  },
  {
    id: 4,
    gambar: Tools4,
    nama: "Tailwind CSS",
    ket: "Framework",
    dad: "400",
  },
  {
    id: 5,
    gambar: Tools6,
    nama: "Javascript",
    ket: "Language",
    dad: "600",
  },
  {
    id: 6,
    gambar: Tools5,
    nama: "Java",
    ket: "Language",
    dad: "600",
  },
  {
    id: 7,
    gambar: Tools7,
    nama: "Node JS",
    ket: "Javascript Runtime",
    dad: "700",
  },
  {
    id: 8,
    gambar: Tools8,
    nama: "Github",
    ket: "Repository",
    dad: "800",
  },
  {
    id: 9,
    gambar: Tools9,
    nama: "Python",
    ket: "Language",
    dad: "900",
  },
  {
    id: 10,
    gambar: Tools10,
    nama: "C++",
    ket: "Language",
    dad: "1000",
  },
  {
    id: 11,
    gambar: Tools11,
    nama: "C",
    ket: "Language",
    dad: "1100",
  },
  {
    id: 12,
    gambar: Tools12,
    nama: "HTML",
    ket: "Language",
    dad: "1200",
  },
  {
    id: 13,
    gambar: Tools13,
    nama: "CSS",
    ket: "Language",
    dad: "1300",
  },
  {
    id: 14,
    gambar: Tools14,
    nama: "MySql",
    ket: "Framework",
    dad: "1900",
  },
  {
    id: 15,
    gambar: Tools15,
    nama: "Amazon Web Services",
    ket: "Cloud Platform",
    dad: "1500",
  },
  {
    id: 16,
    gambar: Tools16,
    nama: "MongoDB",
    ket: "Database",
    dad: "1600",
  },
  {
    id: 17,
    gambar: Tools17,
    nama: "Redis",
    ket: "Database",
    dad: "1700",
  },
];

import Proyek1 from "/assets/proyek/proyek1.jpg";
import Proyek2 from "/assets/proyek/proyek2.jpg";

export const listProyek = [
  {
    id: 1,
    image: Proyek1,
    title: "Document Search with ocr",
    subtitle: "Document Search with OCR is a system that extracts text from images...",
    fullDescription:"Document Search with OCR is a system that extracts text from images and scanned documents using Optical Character Recognition (OCR) and enables users to efficiently search and retrieve relevant information. The project focuses on improving document accessibility by converting unstructured image data into searchable text, making it easier to manage and locate important content.",
    borderColor: "#3B82F6",
    gradient: "linear-gradient(145deg, #3B82F6, #000)",
    url: "https://github.com/Premkr12/Document-Search-with-ocr",
    dad: "100",
  },
  {
    id: 2,
    image: Proyek2,
    title: "SecureShare",
    subtitle: "SecureShare is a secure file-sharing application designed...",
    fullDescription:"SecureShare is a secure file-sharing application designed to provide a safe and efficient way to transfer files between users. The app features end-to-end encryption, secure authentication, and a user-friendly interface. This project showcases the importance of data security in modern applications.",
    borderColor: "#10B981",
    gradient: "linear-gradient(180deg, #10B981, #000)",
    url: "https://github.com/Premkr12/SecureShare",
    dad: "200",
  },
];
