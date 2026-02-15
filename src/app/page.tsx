import Link from "next/link"
export default function Home() {
  return (
    <>
    <h1>Home</h1>
    <button className="p-2 rounded-lg bg-red-500"><Link href="/editor">Go To Editor</Link></button>
    </>
  );
}
