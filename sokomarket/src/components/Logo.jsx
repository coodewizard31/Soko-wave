function Logo() {
  return (
    <div className="logo">
      <picture>
        <source srcSet="/logo-dark.png" media="(prefers-color-scheme: dark)" />
        <img src="/logo-light.png" alt="SokoMart" className="logo-img" />
      </picture>
    </div>
  );
}

export default Logo;