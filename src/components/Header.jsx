import logoURL from "../images/chef-claude-icon.png";
export function Header() {
  return (
    <header>
      <img src={logoURL} alt="chefbot logo" />
      <h1>Chef Bot</h1>
    </header>
  );
}
