import Web3 from "web3";
import React, { Component } from 'react'
//import Input from '@material-ui/core/Input'
//import InputLabel from '@material-ui/core/InputLabel'
//import InputAdornment from '@material-ui/core/InputAdornment'
//import FormControl from '@material-ui/core/FormControl'
import TextField from '@material-ui/core/TextField'
//import Grid from '@material-ui/core/Grid'
import Button from '@material-ui/core/Button'
import { Container } from '@material-ui/core'
import SendIcon from '@material-ui/icons/Send'
//import { withRouter } from 'react-router-dom'
import { withStyles } from '@material-ui/core/styles'

const styles = () => ({
  root: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%,-50%)',
    '& .MuiFormLabel-root': {
      color: '#fff',
    },
    '&  .MuiInputBase-root': {
      color: '#fff',
    },
    '&  .MuiInput-underline:before': {
      borderBottomColor: '#fff',
    },
    '&  .MuiInput-underline:after': {
      borderBottomColor: '#fff',
    },
    '&  .MuiInput-underline:hover': {
      borderBottomColor: '#fff',
    },
    '& .MuiButton-containedPrimary': {
      backgroundColor: '#328888',
      fontFamily: "'Roboto Condensed', sans-serif",
    },
  },
})

class Register extends Component {
  constructor(props) {
    super(props)
    this.state = {
  name: '',
  email: '',
  password: '',
  postalCode: '',
  city: '',
  contact: '',
}
  }

  componentDidMount = async () => {
  if (!window.ethereum) {
    alert("MetaMask not found");
    return;
  }

  const web3 = new Web3(window.ethereum);

  await window.ethereum.request({ method: 'eth_requestAccounts' });

  const accounts = await web3.eth.getAccounts();

  this.setState({ account: accounts[0] });
  window.localStorage.setItem('web3account', accounts[0]);
}
  // validateEmail = (emailField) => {
  //   var reg = /^([A-Za-z0-9_])+([A-Za-z0-9_])+([A-Za-z]{2,4})$/
  //   if (reg.test(emailField) === false) {
  //     return false
  //   }
  //   return true
  // }
  handleChange = (name) => (event) => {
    this.setState({ [name]: event.target.value })
  }

handleSubmit = async () => {

  const { email, password, name, contact, city, postalCode } = this.state
  if (!email || !password) {
    alert("Please fill all required fields")
    return
  }

  if (!window.ethereum) {
    alert("MetaMask not found")
    return
  }

  const accounts = await window.ethereum.request({
    method: 'eth_requestAccounts'
  })
  const walletAddress = accounts[0]
  if (!email || !password || !walletAddress) {
  alert("Please fill all required fields and connect MetaMask")
  return
}
  try {
    const res = await fetch("http://127.0.0.1:5000/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      
      body: JSON.stringify({
        email,
        password,
        name,
        contact,
        city,
        postalCode,
        walletAddress
      })
    })

    const data = await res.text()

    if (res.status !== 200) {
      alert(data.message || data)
      return
    }

    alert("Registration successful")
    window.location = "/login"

  } catch (err) {
    console.log(err)
    alert("Signup failed")
  }
}

  render() {
    const { classes } = this.props
    return (
      <div className="profile-bg">
        <Container style={{ marginTop: '40px' }} className={classes.root}>
          <div className="register-text">Register Here</div>
          <div className="input">
            <TextField
              id="standard-full-width"
              type="name"
              label="Name"
              placeholder="Enter Your Name"
              fullWidth
              value={this.state.name}
              margin="normal"
              InputLabelProps={{
                shrink: true,
              }}
              onChange={this.handleChange('name')}
            />
            <TextField
              id="standard-full-width"
              type="email"
              label="Email Address"
              placeholder="Enter Your Email Address"
              fullWidth
              value={this.state.email}
              margin="normal"
              InputLabelProps={{
                shrink: true,
              }}
              onChange={this.handleChange('email')}
            />
            <TextField
  id="standard-full-width"
  type="password"
  label="Password"
  placeholder="Enter Your Password"
  fullWidth
  value={this.state.password}
  margin="normal"
  InputLabelProps={{
    shrink: true,
  }}
  onChange={this.handleChange('password')}
/>
            <TextField
              id="standard-full-width"
              type="contact"
              label="Contact Number"
              placeholder="Enter Your Contact Number"
              fullWidth
              value={this.state.contact}
              margin="normal"
              InputLabelProps={{
                shrink: true,
              }}
              onChange={this.handleChange('contact')}
            />
         
            <TextField
              id="standard-full-width"
              type="city"
              label="City"
              placeholder="Enter Your City"
              fullWidth
              value={this.state.city}
              margin="normal"
              InputLabelProps={{
                shrink: true,
              }}
              onChange={this.handleChange('city')}
            />
            <TextField
              id="standard-full-width"
              type="postalCode"
              label="Postal Code"
              placeholder="Enter Your Postal Code"
              fullWidth
              value={this.state.postalCode}
              margin="normal"
              InputLabelProps={{
                shrink: true,
              }}
              onChange={this.handleChange('postalCode')}
            />
          </div>
          <div style={{ marginTop: '20px', textAlign: 'center' }}>
            <Button
              variant="contained"
              color="primary"
              endIcon={<SendIcon>submit</SendIcon>}
              onClick={this.handleSubmit}
            >
              Sign Up
            </Button>
          </div>
          <div
            style={{ marginTop: '20px', textAlign: 'center', color: '#fff' }}
          >
            Already have an account?{'   '}{' '}
            <a href="/login" style={{ color: '#328888' }}>
              Login here
            </a>
          </div>
        </Container>
      </div>
    )
  }
}
export default withStyles(styles)(Register)
