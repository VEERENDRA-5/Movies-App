// import Cookies from 'js-cookie'
import Header from '../Header'

import './index.css'

const HomeBanner = props => {
  const {posterDetails} = props
  const {backdropPath, title, overview} = posterDetails

  return (
    <div
      className="bg"
      style={{
        backgroundImage: `url(${backdropPath})`,
        backgroundSize: 'cover',
        height: '90vh',
        width: '100vw',
      }}
    >
      <Header />
      <div className="home-banner">
        <h1 className="home-banner-head">{title}</h1>
        <p className="home-banner-para">{overview} </p>
        <button type="button" className="home-banner-button ">
          Play
        </button>{' '}
      </div>
    </div>
  )
}

export default HomeBanner
