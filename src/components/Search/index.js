import {Component} from 'react'
import Cookies from 'js-cookie'
import {Link} from 'react-router-dom'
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

class Search extends Component {
  state = {
    data: {},
    searchInput: '',
    apiConstant: apiConstants.initial,
    showEmpty: false,
  }

  getData = async () => {
    const {searchInput} = this.state
    if (searchInput === '') {
      return
    }

    this.setState({apiConstant: apiConstants.inProgress})
    const token = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/movies-app/movies-search?search=${searchInput}`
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
      const length = data.total
      if (length === 0) {
        this.setState({showEmpty: true, apiConstant: apiConstants.initial})
      } else {
        this.setState({
          data: upData,
          showEmpty: false,
          apiConstant: apiConstants.success,
        })
      }
    } else {
      this.setState({apiConstant: apiConstants.failure})
    }
  }

  searchInput = text => {
    this.setState({searchInput: text}, this.getData)
  }

  showEmptyResult = () => {
    const {searchInput} = this.state
    return (
      <div className="emptyResult">
        <img
          src="https://res.cloudinary.com/dnbiwzizv/image/upload/v1765947378/Group_l6mprq.svg"
          alt="Img"
          className="empty-img"
        />
        <p style={{color: 'white', fontFamily: 'roboto', marginTop: '10px'}}>
          {`Your search for "${searchInput}" did not find any matches.`}
        </p>
      </div>
    )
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
      case apiConstants.initial:
        return (
          <div className="initial-page">
            <p>Search for results</p>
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
      case apiConstants.success:
        return (
          <div className="search-con">
            {data.map(each => (
              <Link to={`/movies/${each.id}`} key={each.id}>
                <img
                  src={each.backdropPath}
                  alt={each.title}
                  className="search-img"
                />
              </Link>
            ))}
          </div>
        )
      default:
        return null
    }
  }

  render() {
    const {data, searchInput, showEmpty} = this.state
    console.log(data, searchInput, showEmpty)
    return (
      <div className="search-bg">
        <Header searchInput={this.searchInput} />

        {this.renderData()}
        {showEmpty && this.showEmptyResult()}
        <Footer />
      </div>
    )
  }
}

export default Search
