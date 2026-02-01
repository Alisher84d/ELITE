import './elnurbek.css'
import a from '../../assets/a.svg'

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
            </div>
        </>
    )
}
export default Elnurbek;
