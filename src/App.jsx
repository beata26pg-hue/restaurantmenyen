import './App.css'
import Menu from './Menu';

function App() {
  const menuData = [
    {
      id: 1,
      tittel: "Spaghetti Bolognese",
      pris: "159 kr",
      ingredienser: "Spaghetti, kjøttsaus, parmesan",
      kategori: "Hovedrett",
    },
    {
      id: 2,
      tittel: "Kremet Kyllingsuppe",
      pris: "129 kr",
      ingredienser: "Kylling, fløte, gulrøtter, selleri",
      kategori: "Forrett",
    },
    {
      id: 3,
      tittel: "Margarita Pizza",
      pris: "169 kr",
      ingredienser: "Tomatsaus, mozzarella, basilikum",
      kategori: "Hovedrett",
    },
    {
      id: 4,
      tittel: "Sushi Mix",
      pris: "229 kr",
      ingredienser: "Laks, tunfisk, reker, ris",
      kategori: "Hovedrett",
    },
    {
      id: 5,
      tittel: "Cæsarsalat",
      pris: "139 kr",
      ingredienser: "Romanosalat, kylling, parmesan, dressing",
      kategori: "Forrett",
    },
    {
      id: 6,
      tittel: "Brownie med Is",
      pris: "89 kr",
      ingredienser: "Brownie, vaniljeis, sjokoladesaus",
      kategori: "Dessert",
    },
    {
      id: 7,
      tittel: "Taco Tallerken",
      pris: "199 kr",
      ingredienser: "Kjøttdeig, mais, ost, guacamole",
      kategori: "Hovedrett",
    },
    {
      id: 8,
      tittel: "Pannekaker med Syltetøy",
      pris: "99 kr",
      ingredienser: "Pannekaker, jordbærsyltetøy, sukker",
      kategori: "Dessert",
    },
    {
      id: 9,
      tittel: "Reker med Sitron",
      pris: "149 kr",
      ingredienser: "Reker, sitron, dill, brød",
      kategori: "Forrett",
    },
    {
      id: 10,
      tittel: "Entrecôte med Grønnsaker",
      pris: "289 kr",
      ingredienser: "Entrecôte, asparges, poteter, peppersaus",
      kategori: "Hovedrett",
    },
  ];
  return (
    <>
      <div className="divider">
        <span className="line line-small"></span>
        <span className="divider-text label-uppercase">Italiensk restaurant</span>
        <span className="line line-small"></span>
      </div>
      <h1>La Ristorante </h1>
      <p className='undertitle label-uppercase'>En smak av Italia</p>
      <p className='flag'><span></span><span></span><span></span></p>
      <div className="divider">
        <span className="divider-text text-lagre">Vår meny</span>
      </div>
      <Menu dishes={menuData} />
      <div className="divider">
        <span className="line"></span>
        <span className="divider-text text-small">Buon appetito!</span>
        <span className="line"></span>
      </div>
    </>
  );

}

export default App
