import './header.css'
import { FaTruckFast } from "react-icons/fa6";
import { GiWoodenCrate } from "react-icons/gi";
import { GiShop } from "react-icons/gi";
  function Header(){
    return(
        <header>
<nav>
    <div className="nav-div">
<h1>AMBAR <br /> WOOD</h1>
<p>Каталог</p>
<p>Об амбарной доске</p>
<p>Наши работы</p>
<p>О нас</p>
<p>Блог</p>
<p>Контакты</p>
</div>
    <div className="nav-div-2">
<div>
<b>+7 (929) 590 82-87</b>
<small className='small-1'>Москва и Санкт-Петербург</small>
</div>
<button>
Консультация
</button>
    </div>
</nav>
<section className="header-section">
    <div className='ddddd'>Красота, <br /> созданная <br /> природой </div>
   <h1>Качественные <br /><span className='span-1'>амбарные доски</span><br /> от производителя</h1>
   <div className='h-div-1'>
    <div>
<FaTruckFast size={90} color='#E2AE80'/>
<p>Быстрая доставка <br /> по РФ</p>
    </div>
      <div>
<GiWoodenCrate size={90} color='#E2AE80'/>
<p>Все оттенки <br /> в наличии</p>
    </div>
      <div>
<GiShop size={90} color='#E2AE80'/>
<p>Шоурумы в <br /> Москве и Спб</p>
    </div>
   </div>
   <div className='h-div-2'>
    <button className='btn-1d'>Перейти в каталог</button>
    <button className='btn-2d'>Рассчитать стоимость</button>
   </div>
</section>




        </header>
    )
}
export default Header;