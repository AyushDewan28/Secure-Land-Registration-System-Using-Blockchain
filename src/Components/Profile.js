import Web3 from "web3";
import React, { Component } from 'react'
//import TextField from '@material-ui/core/TextField'
import Grid from '@material-ui/core/Grid'
//import Button from '@material-ui/core/Button'
import { Container} from '@material-ui/core'
//import SendIcon from '@material-ui/icons/Send'
//import axios from 'axios'
//import { withRouter, Redirect } from 'react-router-dom'
import Land from '../abis/LandRegistry.json'
import profile from '../images/avatar.png'
import LocationOnIcon from '@material-ui/icons/LocationOn'
import MailIcon from '@material-ui/icons/Mail'
import PhoneIcon from '@material-ui/icons/Phone'
import VpnKeyIcon from '@material-ui/icons/VpnKey'
import AccountBalanceWalletIcon from '@material-ui/icons/AccountBalanceWallet'

class Profile extends Component {
  constructor(props) {
    super(props)
   this.state = {
  account: '',
  balance: '',
  uname: '',
  ucity: '',
  uemail: '',
  ucontact: '',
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
  const account = accounts[0];

  window.localStorage.setItem('web3account', account);

  // ✅ Balance fix
  const rawBalance = await web3.eth.getBalance(account);
  const balance = web3.utils.fromWei(rawBalance, "ether");

  const networkId = await web3.eth.net.getId();
  const LandData = Land.networks[networkId];

  if (!LandData) {
    alert('Contract not deployed');
    return;
  }

  const landList = new web3.eth.Contract(Land.abi, LandData.address);
  
  if (
    !window.localStorage.getItem('authenticated') ||
    window.localStorage.getItem('authenticated') === 'false'
  ) {
    this.props.history.push('/login');
    return;
  }

  // ✅ FIX: use local variable, not state
   let user;

try {
  user = await landList.methods.getUser(account).call();
} catch (error) {
  console.log("Error:", error);
  alert("Profile load failed");
  return;
}

  this.setState({
    uid: user[0],
    uname: user[1],
    ucontact: user[2],
    uemail: user[3],
    ucode: user[4],
    ucity: user[5],
    exist: user[6],
  });
};

  render() {
    return (
      <div className="profile-bg">
        <Container>
          <div className="m-t-180">
            <Grid container spacing={4}>
              <Grid item xs={12} md={4}>
                <div>
                  <img className="profile-img" src={profile} alt="profile" />
                </div>
              </Grid>
              <Grid item xs={12} md={8}>
                <div className="profile-text">
                  <div className="profile-h">{this.state.uname || "Loading..."}</div>
                  <div>
                    <LocationOnIcon
                      style={{ marginTop: '-10px' }}
                    ></LocationOnIcon>
                    {'  '}
                    <span className="profile-t">{this.state.ucity || "Loading..."}</span>
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <MailIcon style={{ marginTop: '-10px' }}></MailIcon>
                    {'  '}
                    <span className="profile-t">{this.state.uemail || "Loading..."}</span>
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <PhoneIcon style={{ marginTop: '-10px' }}></PhoneIcon>
                    {'  '}
                    <span className="profile-t">+91-{this.state.ucontact || "Loading..."}</span>
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <VpnKeyIcon style={{ marginTop: '-10px' }}></VpnKeyIcon>
                    {'  '}
                    <span className="profile-t">{this.state.account}</span>
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <AccountBalanceWalletIcon
                      style={{ marginTop: '-10px' }}
                    ></AccountBalanceWalletIcon>{' '}
                    <span className="profile-t">{this.state.balance} ETH</span>
                  </div>
                </div>
              </Grid>
            </Grid>
          </div>
        </Container>
      </div>
    )
  }
}
export default Profile
