import './elnurbek.css'
import a from '../../assets/a.svg'
import w from '../../assets/w.svg'
import z from '../../assets/z.svg'


  function Elnurbek(){
    return(
        <>
            <div className='conteiner'><br/>
       <div className='text'>
        <h1>СМОТРИТЕ НАС</h1>
        <h1 className='left'>на YOUTUBE</h1>
       </div>
       <div className='red-div'>
      <img src={a}></img>
      <h4 className='top'>Перейти в канал</h4>
       </div>
            </div><br/>
            <div className='video'>
                <iframe width="1089" height="612" src="https://www.youtube.com/embed/sF1lcqUzRxE?list=PLSEfuiuiacN6uhBsSpL-OwNNdtzYdmYQ3" title="#1 ReactJS nima va qanday ishlaydi? || React Uzbek" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div><br /> <br />
            <div className="asosiy">
      <section className="tepaki">
        <div className="ichki">
          <h1 className="sarlav">ПРИГЛАШАЕМ <br /> К СОТРУДНИЧЕСТВУ!</h1>
          
          <p className="matni">
            Если вы дизайнер интерьера, архитектор <br /> 
            или дилер, то для вас <strong>специальные условия</strong>.
          </p>
          
          <p className="izohi">
            Оставляйте заявку и мы вам <br /> 
            подробно расскажем по телефону.
          </p>

          <form className="shakl">
            <div className="input-guruh">
              <label>Ваше имя</label>
              <input type="text" placeholder="Анастасия" className="kirit" />
            </div>
            
            <div className="input-guruh">
              <label>Ваш телефон</label>
              <div className="tel-f">
                <span className="bayro">🇷🇺</span>
                <input type="text" placeholder="+7 (999) 999 99-99" className="kirit" />
              </div>
            </div>

            <button type="submit" className="tugma">Оставить заявку</button>
          </form>

          <p className="shart">
            Нажимая на кнопку "Оставить заявку", вы соглашаетесь с Политикой конфиденциальности данных
          </p>
        </div>
      </section>
      <footer className="pastk">
        <div className="ichki qator">
          <h2 className="katta">РАБОТАЕМ <br /> <span>ПО ВСЕЙ РОССИИ</span></h2>
          
          <div className="tanlov">
            <span className="kichik">Выберите интересующий шоурум:</span>
            <div className="tugmalar">
              <button className="shahr faol">Москва</button>
              <button className="shahr">Санкт-Петербург</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
    <div className="jon">
      <div className="rom">
        <div className="ich yon">
          <div className="xar">
            <img src={z}className="ras" />
          </div>

          <div className="mal">
            <h3 className="sha">Москва</h3>
            <p className="man">ул. Тимирязевская, д. 1, стр. 2</p>
            
            <div className="alo">
              <span className="tel">+7 (929) 590 82-87</span>
              <div className="wat"><img src={w}/></div> 
            </div>

            <a href="/" className="ema">we@ambarwood.ru</a>
            <p className="sav">По вопросам сотрудничества</p>

            <div className="ijt">
              <p>Подписывайте на наши соц.сети:</p>
              <div className="saf">
                <div className="vk"></div>
                <div className="yt"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="obun">
        <div className="ich yon">
          <div className="mat">
            <h2>ОСТАВЬТЕ <span className="oq">ВАШ E-MAIL</span></h2>
            <p>И будьте в курсе наших <strong>секретных акций</strong></p>
          </div>
          
          <div className="for">
            <div className="yoz">
              <input type="email" placeholder="Ваш e-mail" className="kir" />
              <button className="tug">Подписаться</button>
            </div>
            <p className="sir">Нажимая на кнопку, вы соглашаетесь с Политикой конфиденциальности данных</p>
          </div>
        </div>
      </div>
    </div>




        </>
    )
}
export default Elnurbek;
