import Link from "next/link";

export default function LoginInvite({ text }: { text: string }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
      <p className="text-gray-700 mb-5">{text}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/register" className="bg-red-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-red-700 transition">Crear cuenta gratis</Link>
        <Link href="/login" className="bg-white text-gray-700 border border-gray-200 px-5 py-2 rounded-lg font-medium hover:border-red-300 transition">Ya tengo cuenta</Link>
      </div>
    </div>
  );
}
