import Web3 from "web3";
import React, { Component } from 'react'
import TextField from '@material-ui/core/TextField'
import Button from '@material-ui/core/Button'
import { Container } from '@material-ui/core'
import SendIcon from '@material-ui/icons/Send'
import Land from '../abis/LandRegistry.json'

import axios from 'axios';


class Register extends Component {
  constructor(props) {
    super(props)
    this.state = {
      name: '',
      email: '',
      pan: '',
      occupation: '',
      state: '',
      address: '',
      postalCode: '',
      city: '',
      contact: '',
      laddress: '',
      lstate: '',
      lcity: '',
      lamount: '',
      larea: '',
      lpostalCode: '',
      ipfsHash: '',
    }
  }

  componentDidMount = async () => {
    if (!window.ethereum) {
  console.log("MetaMask not found");
  return;
}
const web3 = new Web3(window.ethereum);
    const acc = await window.localStorage.getItem('web3account')
    this.setState({ account: acc })
    // console.log(acc)
    const networkId = await web3.eth.net.getId()
    const LandData = Land.networks[networkId]
    if (LandData) {
      const landList = new web3.eth.Contract(Land.abi, LandData.address)
      this.setState({ landList })
    } else {
      window.alert('Token contract not deployed to detected network.')
    }
    if (
      !window.localStorage.getItem('authenticated') ||
      window.localStorage.getItem('authenticated') === 'false'
    )
      this.props.history.push('/login')
  }
  validateEmail = (emailField) => {
    var reg = /^([A-Za-z0-9_])+([A-Za-z0-9_])+([A-Za-z]{2,4})$/
    if (reg.test(emailField) === false) {
      return false
    }
    return true
  }
  handleChange = (name) => (event) => {
    this.setState({ [name]: event.target.value })
    console.log(this.state)
  }
 

  async propertyID(laddress, lamount) {
    if (!this.state.landList) {
  alert("Contract not loaded");
  return;
}
    const propertyId = await this.state.landList.methods
      .computeId(laddress, lamount)
      .call()
    this.setState({ propertyId })
    console.log(propertyId)
  }

  async Register(dataObj, account, laddress, lamount, propertyId) {
  try {
    console.log("Uploading to IPFS...");

    // ✅ Upload to IPFS
    

    const data = JSON.stringify(dataObj)

const res = await axios.post(
  "https://api.pinata.cloud/pinning/pinJSONToIPFS",
  data,
  {
    headers: {
      "Content-Type": "application/json",
      pinata_api_key: "9630fbadc7cb94ea8a73",
      pinata_secret_api_key: "ff45ccd38dd96fac6c812f97cacf6c4ed16cdab1ee35be449d0f149be74da87e"
    }
  }
)

const ipfsHash = res.data.IpfsHash

    console.log("IPFS Hash:", ipfsHash);

    // ✅ Send REAL hash to blockchain
    await this.state.landList.methods
  .Registration(
    account,
    ipfsHash,
    laddress,
    lamount,
    propertyId,
    'Not Approved'
  )
  .send({
    from: account,
    gas: 3000000
  });

console.log("Transaction successful");

window.alert('Transaction successful');

window.location.reload();

  } catch (error) {
    console.error("IPFS Upload Error:", error);
  }
}
  handleSubmit = async () => {
    if (!this.state.laddress || !this.state.lamount) {
  alert("Fill all required fields");
  return;
}
  console.log("Signup started");

  console.log("Step 1: Start");

  if (window.ethereum) {
    console.log("Step 2: MetaMask detected");
    await window.ethereum.request({ method: 'eth_requestAccounts' });
  } else {
    console.log("MetaMask NOT found");
    return;
  }

  console.log("Step 3: After MetaMask");

  const web3 = new Web3(window.ethereum);
  const accounts = await web3.eth.getAccounts();
  const account = accounts[0];

  console.log("Step 4: Account =", account);

  // 🔴 VERY IMPORTANT: check contract
  console.log("Contract =", this.state.landList);
if (!this.state.landList) {
  alert("Contract not loaded");
  return;
}
const amountInWei = web3.utils.toWei(this.state.lamount, "ether");
const propertyId = await this.state.landList.methods
    .computeId(this.state.laddress, amountInWei)
    .call();

  console.log("Step 5: propertyId =", propertyId);
const data = {
  name: this.state.name,
  email: this.state.email,
  contact: this.state.contact,
  pan: this.state.pan,
  occupation: this.state.occupation,
  address: this.state.address,
  state: this.state.state, 
  city: this.state.city,
  postalCode: this.state.postalCode,
  laddress: this.state.laddress,
  lcity: this.state.lcity,
  lstate: this.state.lstate,
  lpostalCode: this.state.lpostalCode,
  larea: this.state.larea
};
  await this.Register(
    data,
    account,
    this.state.laddress,
    amountInWei,
    propertyId
  );

  console.log("Step 6: Register called");
};


  onChange = async (e) => {
  console.log("File upload disabled");
}
  fileSelectedHandler = async (e) => {
  console.log("Image upload disabled");
}

    // this.setState({ images: [...e.target.files] })
    // console.log(this.state.images)
    //   for (let i = 0; i < this.state.images.length; i++) {
    //     const file = this.state.images[i]
    //     var reader = new FileReader()
    //     reader.readAsDataURL(file)
    //     console.log(file)

    //     reader.onload = (e) => {
    //       this.setState({ image: [...this.state.image, e.target.result] })
    // }
    // }
  

render() {
  return (
    <Container style={{ marginTop: '30px' }}>
      <h1 style={{ textAlign: 'center', fontWeight: '600' }}>
        Owner's Details
      </h1>

     <TextField
  label="Name"
  fullWidth
  margin="normal"
  onChange={this.handleChange("name")}
/>

<TextField
  label="Email"
  fullWidth
  margin="normal"
  onChange={this.handleChange("email")}
/>

<TextField
  label="Contact"
  fullWidth
  margin="normal"
  onChange={this.handleChange("contact")}
/>

<TextField
  label="PAN"
  fullWidth
  margin="normal"
  onChange={this.handleChange("pan")}
/>

<TextField
  label="Owner Address"
  fullWidth
  margin="normal"
  onChange={this.handleChange("address")}
/>

<TextField
  label="State"
  fullWidth
  margin="normal"
  onChange={this.handleChange("state")}
/>

<TextField
  label="City"
  fullWidth
  margin="normal"
  onChange={this.handleChange("city")}
/>

<TextField
  label="Postal Code"
  fullWidth
  margin="normal"
  onChange={this.handleChange("postalCode")}
/>

<TextField
  label="Occupation"
  fullWidth
  margin="normal"
  onChange={this.handleChange("occupation")}
/>

<hr />

<h2>Land Details</h2>

<TextField
  label="Land Address"
  fullWidth
  margin="normal"
  onChange={this.handleChange("laddress")}
/>

<TextField
  label="State"
  fullWidth
  margin="normal"
  onChange={this.handleChange("lstate")}
/>

<TextField
  label="City"
  fullWidth
  margin="normal"
  onChange={this.handleChange("lcity")}
/>

<TextField
  label="Postal Code"
  fullWidth
  margin="normal"
  onChange={this.handleChange("lpostalCode")}
/>

<TextField
  label="Area"
  fullWidth
  margin="normal"
  onChange={this.handleChange("larea")}
/>

<TextField
  label="Amount (ETH)"
  fullWidth
  margin="normal"
  onChange={this.handleChange("lamount")}
/>
      
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <Button
  variant="contained"
  color="primary"
  endIcon={<SendIcon>submit</SendIcon>}
  onClick={this.handleSubmit}
>
  Submit
</Button>
      </div>
    </Container>
  );
}
}

export default Register;