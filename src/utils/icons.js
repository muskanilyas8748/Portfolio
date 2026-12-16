import logo_html from "../assets/skills/html5.svg";
import logo_css from "../assets/skills/css3.svg";
import logo_js from "../assets/skills/javascript.svg";
import logo_bootstrap from "../assets/skills/bootstrap.svg";
import logo_react from "../assets/skills/react.svg";
import logo_php from "../assets/skills/php.svg";
import logo_csharp from "../assets/skills/csharp.svg";
import logo_dotnet from "../assets/skills/dotnet.svg";
import logo_node from "../assets/skills/nodejs.svg";
import logo_express from "../assets/skills/express.svg";
import logo_mysql from "../assets/skills/mysql.svg";
import logo_sqlserver from "../assets/skills/sqlserver.svg";
import logo_mongodb from "../assets/skills/mongodb.svg";
import logo_firebase from "../assets/skills/firebase.svg";
import logo_flutter from "../assets/skills/flutter.svg";
import logo_dart from "../assets/skills/dart.svg";
import logo_figma from "../assets/skills/figma.svg";
import logo_git from "../assets/skills/git.svg";
import logo_github from "../assets/skills/github.svg";
import logo_office from "../assets/skills/office.svg";
import logo_dataentry from "../assets/skills/dataentry.svg";

import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaEnvelope,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaPhp,
  FaFigma,
  FaMicrosoft,
  FaDatabase,
  FaKeyboard,
} from "react-icons/fa";
import {
  SiJavascript,
  SiMongodb,
  SiTailwindcss,
  SiExpress,
  SiMysql,
  SiFirebase,
  SiFlutter,
  SiDart,
  SiDotnet,
  SiSharp,
} from "react-icons/si";

const iconMap = {
  react: FaReact,
  node: FaNodeJs,
  js: SiJavascript,
  mongodb: SiMongodb,
  tailwind: SiTailwindcss,
  git: FaGitAlt,
  github: FaGithub,
  mail: FaEnvelope,
  html: FaHtml5,
  css: FaCss3Alt,
  bootstrap: FaBootstrap,
  php: FaPhp,
  csharp: SiSharp,
  dotnet: SiDotnet,
  express: SiExpress,
  mysql: SiMysql,
  sqlserver: FaDatabase,
  firebase: SiFirebase,
  flutter: SiFlutter,
  dart: SiDart,
  figma: FaFigma,
  office: FaMicrosoft,
  dataentry: FaKeyboard,
};

export function getIcon(key) {
  return iconMap[key] || FaReact;
}

// Real brand logos (full colour) used in the Skills section.
// `tone` marks logos that are too dark for the black icon box ("mono" = shown white, "bright" = lightened).
const logoMap = {
  html: { src: logo_html },
  css: { src: logo_css },
  js: { src: logo_js },
  bootstrap: { src: logo_bootstrap },
  react: { src: logo_react },
  php: { src: logo_php },
  csharp: { src: logo_csharp },
  dotnet: { src: logo_dotnet },
  node: { src: logo_node },
  express: { src: logo_express, tone: "mono" },
  mysql: { src: logo_mysql, tone: "bright" },
  sqlserver: { src: logo_sqlserver, tone: "bright" },
  mongodb: { src: logo_mongodb },
  firebase: { src: logo_firebase },
  flutter: { src: logo_flutter },
  dart: { src: logo_dart },
  figma: { src: logo_figma },
  git: { src: logo_git },
  github: { src: logo_github, tone: "mono" },
  office: { src: logo_office },
  dataentry: { src: logo_dataentry },
};

export function getLogo(key) {
  return logoMap[key];
}