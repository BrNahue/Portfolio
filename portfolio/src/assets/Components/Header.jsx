function Header() {
  return (
    <header className="flex items-center justify-center absolute rounded-md top-4 p-3 bg-black opacity-50 min-w-[700px]">
        <nav className="flex space-x-30 text-white font-medium ">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
        </nav>
    </header>
  );
}

export default Header;
