import React from 'react'
import Web3 from "web3";
import TextField from '@material-ui/core/TextField'
import Button from '@material-ui/core/Button'
import { Container } from '@material-ui/core'

class Login extends React.Component {
constructor(props) {
super(props)
this.state = {
email: '',
password: '',
}
}

componentDidMount() {
if (window.localStorage.getItem('authenticated') === 'true') {
window.location = '/dashboard'
}
}

handleChange = (e) => {
this.setState({ [e.target.name]: e.target.value })
}

handleSubmit = async () => {
const { email, password } = this.state

if (!email || !password) {
  alert("Enter email and password")
  return
}

if (!window.ethereum) {
  alert("MetaMask not found")
  return
}

try {
  const res = await fetch("http://127.0.0.1:5000/userlogin", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  })

  const data = await res.json()

  if (res.status !== 200) {
    alert(data.message)
    return
  }

  const accounts = await window.ethereum.request({
    method: "eth_requestAccounts"
  })

  const account = accounts[0]

  if (!data.walletAddress || account.toLowerCase() !== data.walletAddress.toLowerCase()) {
    alert("Please switch MetaMask account")
    return
  }

  window.localStorage.setItem("authenticated", true)
  window.localStorage.setItem("web3account", account)

  window.location = "/dashboard"

} catch (err) {
  console.log(err)
  alert("Login failed")
}

}

render() {
return (
<div style={{ marginTop: "100px", textAlign: "center" }}> <Container maxWidth="sm"> <h2>User Login</h2>

      <TextField
        label="Email"
        name="email"
        fullWidth
        margin="normal"
        onChange={this.handleChange}
      />

      <TextField
        label="Password"
        name="password"
        type="password"
        fullWidth
        margin="normal"
        onChange={this.handleChange}
      />

      <Button
        variant="contained"
        color="primary"
        onClick={this.handleSubmit}
        style={{ marginTop: "20px" }}
      >
        Login
      </Button>
    </Container>
  </div>
)
}
}

export default Login
