import './footer.css'

 function Footer(){
    return(
        <>
<footer className="base">
      <div className="main">

        <div className="side">
          <div className="logo">
            <span className="name">AMBAR</span>
            <span className="wood">WOOD</span>
          </div>
          <p className="copy">© 2023. Все права защищены</p>
        </div>

        <div className="list">
          <h4 className="head">МЕНЮ</h4>
          <ul className="item">
            <li>Каталог</li>
            <li>Об амбарной доске</li>
            <li>Наши работы</li>
            <li>О нас</li>
            <li>Контакты</li>
          </ul>
        </div>

        <div className="info">
          <h4 className="head">ИНФОРМАЦИЯ</h4>
          <ul className="item">
            <li>Политика конфиденциальности</li>
            <li>Публичная оферта</li>
            <li>Доставка</li>
            <li>Оплата</li>
          </ul>
        </div>


        <div className="talk">
          <h4 className="head">КОНТАКТЫ</h4>
          <div className="addr">
            <p>Москва, ул. Тимирязевская, д.1, стр.2</p>
            <p>Санкт-Петербург, ул. Швецова, д.41К</p>
          </div>
          <p className="call">+7 (929) 590 82-87</p>
        </div>
      </div>
    </footer>
        
        </>
    )
}

export default Footer;