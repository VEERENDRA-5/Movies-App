import Cookies from 'js-cookie'

import Header from '../Header'
import Footer from '../Footer'

import './index.css'

const Account = props => {
  const username = localStorage.getItem('username')
  const unvisible = '**********'
  console.log(username)

  const onClickLogout = () => {
    const {history} = props
    localStorage.removeItem('username')

    Cookies.remove('jwt_token')

    history.replace('/login')
  }

  return (
    <div style={{backgroundColor: 'black', height: '100vh'}}>
      <Header />
      <div className="account-bg">
        <h1 className="account-head">Account</h1>
        <hr />
        <div className="sub">
          <p className="side-headings">Member ship</p>
          <div>
            <p>{`Username: ${username}@gmail.com`}</p>
            <p>{`Password: ${unvisible}`}</p>
          </div>
        </div>
        <hr />
        <div className="sub">
          <p className="side-headings">Plan Details</p>
          <div>
            <p>Premium</p>
            <p>Ultra Hd</p>
          </div>
        </div>
        <button type="button" onClick={onClickLogout} className="logout-button">
          Logout
        </button>
      </div>
      <Footer />
    </div>
  )
}

export default Account
