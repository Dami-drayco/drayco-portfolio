export default function Footer() {
  return (
    <footer className="border-t border-black/5 py-8 px-4">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
        <p>© {new Date().getFullYear()} Drayco. Built with React + Tailwind.</p>
        <p>Full-Stack Developer & CS Student</p>
      </div>
    </footer>
  )
}
