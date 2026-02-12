import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="app-header">
      <h1 className="app-title">NoteCore</h1>
      <ThemeToggle />
    </header>
  );
}
