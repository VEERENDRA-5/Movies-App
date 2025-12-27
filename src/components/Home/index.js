import {Component} from 'react'

import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import HomeBanner from '../Home-banner'
import TrendingMovies from '../TrendingMovies'

import Originals from '../Originals'

import Header from '../Header'

import Footer from '../Footer'
import './index.css'

const apiConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Home extends Component {
  state = {data: {}, apiConstant: apiConstants.initial}

  componentDidMount() {
    this.getRandomOne()
  }

  getRandomOne = async () => {
    this.setState({apiConstant: apiConstants.inProgress})
    const token = Cookies.get('jwt_token')

    const url = 'https://apis.ccbp.in/movies-app/originals'
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const totallength = data.results.length
      const randomNumber = Math.floor(Math.random() * totallength)
      const randomOne = data.results[randomNumber]

      const upData = {
        id: randomOne.id,
        overview: randomOne.overview,
        posterPath: randomOne.poster_path,
        title: randomOne.title,
        backdropPath: randomOne.backdrop_path,
      }

      this.setState({data: upData, apiConstant: apiConstants.success})
    } else {
      this.setState({data: {}, apiConstant: apiConstants.failure})
    }
  }

  loadingPage = () => (
    <div>
      <Header />
      <div>
        {' '}
        <div className="loader-container" data-tesid="loader">
          <Loader type="TailSpin" color="#D81F26" height={50} width={50} />
        </div>
      </div>
      <Footer />
    </div>
  )

  renderData = () => {
    const {apiConstant, data} = this.state
    switch (apiConstant) {
      case apiConstants.inProgress:
        return this.loadingPage()
      case apiConstants.success:
        return (
          <>
            <HomeBanner posterDetails={data} />
            <TrendingMovies />
            <Originals />
            <Footer />
          </>
        )
      default:
        return null
    }
  }

  render() {
    return <div className="home-bg">{this.renderData()}</div>
  }
}

export default Home
