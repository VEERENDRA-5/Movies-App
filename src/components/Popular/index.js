import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import Header from '../Header'
import Footer from '../Footer'

import './index.css'

const apiConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Popular extends Component {
  state = {data: {}, apiConstant: apiConstants.initial}

  componentDidMount() {
    this.getPopulardata()
  }

  getPopulardata = async () => {
    this.setState({apiConstant: apiConstants.inProgress})
    const token = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/movies-app/popular-movies'
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const upData = data.results.map(each => ({
        id: each.id,
        overview: each.overview,
        posterPath: each.poster_path,
        title: each.title,
        backdropPath: each.backdrop_path,
      }))
      this.setState({data: upData, apiConstant: apiConstants.success})
    } else {
      this.setState({data: {}, apiConstant: apiConstants.failure})
    }
  }

  renderData = () => {
    const {data, apiConstant} = this.state
    switch (apiConstant) {
      case apiConstants.inProgress:
        return (
          <div className="loader-container" data-tesid="loader">
            <Loader type="TailSpin" color="#D81F26" height={50} width={50} />
          </div>
        )
      case apiConstants.success:
        return (
          <div className="popular-con">
            {data.map(each => (
              <Link to={`/movies/${each.id}`} key={each.id}>
                <img
                  src={each.posterPath}
                  alt={each.title}
                  className="popular-img"
                />
              </Link>
            ))}
          </div>
        )
      case apiConstants.failure:
        return (
          <div
            style={{
              backgroundColor: 'black',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              color: 'white',
              fontFamily: 'roboto',
            }}
          >
            <img
              src="https://res.cloudinary.com/dnbiwzizv/image/upload/v1766237673/Background-Complete_aqrccl.png"
              alt="failure view"
              style={{height: '150px', width: '180px', margin: '15px'}}
            />
            <p>Something went wrong. please try again</p>
            <button
              type="button"
              style={{
                background: 'none',
                border: 'none',
                height: '36px',
                width: '110px',
              }}
              onClick={this.getPopulardata}
            >
              Try again
            </button>
          </div>
        )

      default:
        return null
    }
  }

  render() {
    return (
      <div className="Popular-bg">
        <Header />
        {this.renderData()}
        <Footer />
      </div>
    )
  }
}

export default Popular
