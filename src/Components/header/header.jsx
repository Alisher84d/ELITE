import './header.css'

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
   <h1>Качественные <br /><span className='span-1'>амбарные доски</span><br /> от производителя</h1>
   <div className='h-div-1'></div>
   <div className='h-div-2'></div>
</section>
        </header>
    )
}

export default Header;