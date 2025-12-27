import {Component} from 'react'
import {Link} from 'react-router-dom'
import Loader from 'react-loader-spinner'

import Cookies from 'js-cookie'
import Header from '../Header'

import Footer from '../Footer'

import './index.css'

const apiConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class MovieDetails extends Component {
  state = {data: {}, apiConstant: apiConstants.initial}

  componentDidMount() {
    this.getMovieDetails()
  }

  getMovieDetails = async () => {
    this.setState({apiConstant: apiConstants.inProgress})

    const {match} = this.props
    const {params} = match
    const {id} = params
    const token = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/movies-app/movies/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const details = data.movie_details
      const upData = {
        adult: details.adult,
        backdropPath: details.backdrop_path,
        budget: details.budget,
        genres: details.genres.map(each => ({
          id: each.id,
          name: each.name,
        })),
        id: details.id,
        overview: details.overview,
        posterPath: details.poster_path,
        releaseDate: details.release_date,
        runtime: details.runtime,
        similarMovies: details.similar_movies.map(each => ({
          id: each.id,
          overview: each.overview,
          posterPath: each.poster_path,
          title: each.title,
          backdropPath: each.backdrop_path,
        })),
        spokenLanguages: details.spoken_languages.map(each => ({
          id: each.id,
          englishName: each.english_name,
        })),
        title: details.title,
        voteAverage: details.vote_average,
        voteCount: details.vote_count,
      }
      this.setState({data: upData, apiConstant: apiConstants.success})
    } else {
      this.setState({data: {}, apiConstant: apiConstants.failure})
    }
  }

  runtime = (time, adult, releaseDate) => {
    const runtime = time
    const hrs = Math.floor(runtime / 60)
    const min = runtime % 60
    const date = new Date(releaseDate)
    const yearonly = date.getFullYear()
    console.log(yearonly)
    return (
      <div className="content-details">
        <p className="content-det">{`${hrs}h ${min}mins`}</p>
        <p className="content-det"> {adult ? 'A' : 'U/A'}</p>
        <p className="content-det">{yearonly}</p>
      </div>
    )
  }

  similarMovies = () => {
    const {data} = this.state
    const similarData = data.similarMovies.slice(0, 7)
    return (
      <div className="similarMovies">
        {similarData.map(each => (
          <Link to={`/movies/${each.id}`} key={each.id}>
            <img
              src={each.backdropPath}
              alt={each.title}
              className="similarMovies-img"
            />
          </Link>
        ))}
      </div>
    )
  }

  renderData = () => {
    const {data, apiConstant} = this.state
    switch (apiConstant) {
      case apiConstants.inProgress:
        return (
          <div style={{backgroundColor: 'black'}}>
            <Header />
            <div className="loader-container" data-tesid="loader">
              <Loader type="TailSpin" color="#D81F26" height={50} width={50} />
            </div>
            <Footer />
          </div>
        )
      case apiConstants.success:
        return (
          <div>
            <div
              style={{
                backgroundImage: `url(${data.posterPath})`,
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                height: '80vh',
                width: '100%',
              }}
            >
              <Header />
              <div className="movie-content">
                <h1 className="content-head">{data.title}</h1>
                {this.runtime(data.runtime, data.adult, data.releaseDate)}
                <p className="content-overview">{data.overview}</p>
                <button type="button" className="content-button">
                  play
                </button>
              </div>
            </div>
            <div className="movie-details">
              <div>
                <h1 className="details-head">Genres</h1>
                <ul className="list-items">
                  {data.genres.map(each => (
                    <li key={each.id}>
                      <p> {each.name}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h1 className="details-head">Audio Available</h1>
                <ul className="list-items">
                  {data.spokenLanguages.map(each => (
                    <li key={each.id}>
                      <p>{each.englishName}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div>
                  <h1 className="details-head">Rating count</h1>
                  <p className="list-items">{data.voteCount}</p>
                </div>
                <div>
                  <h1 className="details-head">Rating Average</h1>
                  <p className="list-items">{data.voteAverage}</p>
                </div>
              </div>
              <div>
                <div>
                  <h1 className="details-head">Budget</h1>
                  <p className="list-items">{data.budget}</p>
                </div>{' '}
                <div>
                  <h1 className="details-head">Release Date</h1>
                  <p className="list-items">{data.releaseDate}</p>
                </div>
              </div>
            </div>
            <h1 className="similarMovies-head">More like this</h1>
            {this.similarMovies()}
            <Footer />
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
    const {data, apiConstant} = this.state
    console.log(data.genres, apiConstant)
    return this.renderData()
  }
}

export default MovieDetails
