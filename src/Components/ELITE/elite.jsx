import './elite.css'
import Slider from '../../path/slider';
import img182 from '../../assets/Group 182.png'
import { FaPen } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
  function Elite(){
    return(
        <main>
          <section className="section-3">
            <div className="div-sec-3-1">
              <div className="div-q"><h2>Амбарная доска <br /> для стен</h2><FaArrowRightLong /></div>

                       
              <div className="div-w"><h2>Мебель <br /> из старых лодок</h2><FaArrowRightLong /></div>

            
                       
              <div className="div-e"><h2>Зеркала</h2><FaArrowRightLong /></div>

   
              <div className="div-r"><h2>Амбарная доска <br /> для стен</h2><FaArrowRightLong /></div>
                      
              <div className="div-t"><h2>Старинный <br /> кирпич <br />
(императорский)</h2><FaArrowRightLong /></div>

            </div>
         

          
            <div className="div-sec-3-2">
  

                       
              <div className="div-w2"><h2>Старая <br /> половая доска</h2><FaArrowRightLong /></div>

            
                       
              <div className="div-e2"><h2>Зеркала</h2><FaArrowRightLong /></div>

   
              <div className="div-r2"><h2>Амбарная доска <br /> для стен</h2><FaArrowRightLong /></div>
                      
<div className="div-q2"><h2>Стеновые <br /> панели</h2><FaArrowRightLong /></div>
            </div>
          </section>
<section className="section-4">
  <div className='absolute-div-2'><p>Оставьте заявку или позвоните нам по номеру:</p><b>+7 (929) 590 82-87</b></div>
  <div className="sec-4-div-1"><h1 className='h-q'>Оставьте заявку или позвоните нам по номеру:</h1><h1 className='h-w'>с радостью ответим на них!</h1></div>
  <div className="sec-4-div-2"><form action="" className='form-1'><div><label htmlFor="">Ваше имя</label><input type="text" placeholder='Анастасия'/></div>
  <div><label htmlFor="">Ваш телефон</label><input type="text" placeholder='+7 (999) 999 99-99'/></div>
  </form><button className='input-btn'>Оставить заявку</button></div>
  <p className='p-h-2'>Нажимая на кнопку “Оставить заявку”, вы соглашаетесь с Политикой конфиденциальности данных</p>
</section>
<section className="section-5">
<div className="sec-div-5-1">
  <h1>реализовали</h1>
  <button><FaPen /><p>Бесплатный замер</p></button>
  <button>Все проекты</button>
</div>
<Slider/>
</section>
        </main>
    )
}

export default Elite;
