import Link from "next/link";

const Header = () => {
  return (
    <header>
      <strong>My Next js</strong>
      <nav>
        <Link href={"/"}>Home</Link>
        <Link href={"/about"}>About</Link>
      </nav>
    </header>
  );
};

export default Header;
