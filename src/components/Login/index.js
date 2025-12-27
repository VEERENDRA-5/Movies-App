import {Component} from 'react'

import Cookies from 'js-cookie'

import './index.css'

class Login extends Component {
  state = {username: '', password: '', error: false, errorMsg: ''}

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onSubmitSuccess = jwtToken => {
    const {username, password} = this.state
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken,{expires:20})

    localStorage.setItem('username', username)
    localStorage.setItem('password', password)
    history.replace('/')
  }

  onSubmitfailure = msg => {
    this.setState({error: true, errorMsg: msg})
  }

  onSubmitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitfailure(data.error_msg)
    }
  }

  render() {
    const {username, password, error, errorMsg} = this.state
    return (
      <div className="login-bg">
        <img
          src="https://res.cloudinary.com/dnbiwzizv/image/upload/v1765962820/Group_7399_el1a0n.png"
          alt="login website logo"
          className="login-logo"
        />
        <form className="form-ele" onSubmit={this.onSubmitForm}>
          <h1 className="login-head">Login</h1>
          <div className="name-input-con">
            <label htmlFor="username">USERNAME</label>
            <input
              type="text"
              onChange={this.onChangeUsername}
              id="username"
              placeholder="Username"
              value={username}
              className="input"
            />
          </div>
          <div className="name-input-con">
            <label htmlFor="password">PASSWORD</label>
            <input
              type="password"
              placeholder="Enter password"
              onChange={this.onChangePassword}
              value={password}
              className="input"
              id="password"
            />
          </div>
          {error && <p className="error">{errorMsg}</p>}
          <button type="submit" className="login-button">
            Login
          </button>
        </form>
      </div>
    )
  }
}

export default Login
