"use client"; 
import Link from "next/link";


export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <h2>My Portfolio</h2>
      <ul>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/projects">Projects</Link></li>
        <li><Link href="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}
