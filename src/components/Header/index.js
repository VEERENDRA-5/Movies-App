import {Component} from 'react'

import {Link} from 'react-router-dom'
import {IoIosCloseCircle} from 'react-icons/io'
import {HiOutlineSearch} from 'react-icons/hi'
import {AiOutlineMenuFold} from 'react-icons/ai'

import './index.css'

class Header extends Component {
  state = {showSearchbar: false, showMenubar: false}

  onChangeSearchIput = event => {
    const {searchInput} = this.props
    if (event.key === 'Enter') {
      searchInput(event.target.value)
    }
  }

  onClickMenu = () => {
    this.setState(prevState => ({showMenubar: !prevState.showMenubar}))
  }

  onClickIcon = () => {
    this.setState(prevState => ({showSearchbar: !prevState.showSearchbar}))
  }

  renderMenuBar = () => (
    <div className="menubar">
      <Link to="/" className="link">
        <h1>Home</h1>
      </Link>
      <Link to="/popular" className="link">
        <h1>Popular</h1>
      </Link>
      <Link to="/account" className="link">
        <h1>Account</h1>
      </Link>
      <button type="button" className="closeicon" onClick={this.onClickMenu}>
        <IoIosCloseCircle className="closeicon" />
      </button>
    </div>
  )

  render() {
    const {showSearchbar, showMenubar} = this.state
    return (
      <>
        <div className="Header">
          <div className="nav-1">
            {' '}
            <Link to="/" className="link">
              <img
                src="https://res.cloudinary.com/dnbiwzizv/image/upload/v1765962820/Group_7399_el1a0n.png"
                alt="website logo"
                className="home-logo"
              />
            </Link>{' '}
            <ul className="nav-items">
              <Link to="/" className="link">
                <li>Home</li>
              </Link>
              <Link to="/popular" className="link">
                <li>popular</li>
              </Link>
            </ul>
          </div>
          <div className="nav-2">
            <div className="searchBar">
              {showSearchbar && (
                <input
                  type="search"
                  onKeyDown={this.onChangeSearchIput}
                  placeholder="search"
                  className="search"
                />
              )}
            </div>
            <Link to="/search" className="link">
              <button
                type="button"
                className="icon"
                data-testid="searchButton"
                onClick={this.onClickIcon}
              >
                <HiOutlineSearch />
              </button>
            </Link>
            <Link to="/account" className="link">
              <img
                src="https://res.cloudinary.com/dnbiwzizv/image/upload/v1765867710/Avatar_1_jgpxg6.png"
                alt="profile"
                className="avatar"
              />
            </Link>
            <button type="button" className="menu" onClick={this.onClickMenu}>
              <AiOutlineMenuFold />
            </button>
          </div>
        </div>
        {showMenubar && this.renderMenuBar()}
      </>
    )
  }
}

export default Header
