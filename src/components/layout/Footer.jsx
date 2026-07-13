function Footer() {
  return (
    <footer className="px-6 md:px-12 py-8 text-sm text-neutral-500 flex justify-between items-center">
      <p>© {new Date().getFullYear()} Ikrama Sattar. All rights reserved.</p>
      <p>Built with React + GSAP</p>
    </footer>
  )
}

export default Footer