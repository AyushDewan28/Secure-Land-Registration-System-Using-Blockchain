import Web3 from "web3";
import React, { Component } from 'react'
//{ withRouter, Redirect } from 'react-router-dom'
import {Container, CircularProgress } from '@material-ui/core'
import Land from '../abis/LandRegistry.json'
import ipfs from '../ipfs'
import Table from '../Containers/Owner_Table'
import AvailableTable from '../Containers/Buyer_Table'
import { withStyles } from '@material-ui/core/styles'
import AppBar from '@material-ui/core/AppBar'
import Tabs from '@material-ui/core/Tabs'
import Tab from '@material-ui/core/Tab'
import Typography from '@material-ui/core/Typography'
import Box from '@material-ui/core/Box'
import PropTypes from 'prop-types'
// import SwipeableViews from 'react-swipeable-views'
import RegistrationForm from '../Containers/RegistrationForm'
import axios from 'axios'


function TabPanel(props) {
  const { children, value, index, ...other } = props

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box p={3}>
          <div>{children}</div>
        </Box>
      )}
    </div>
  )
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.any.isRequired,
  value: PropTypes.any.isRequired,
}

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    'aria-controls': `full-width-tabpanel-${index}`,
  }
}

const styles = (theme) => ({
  container: {
    '& .MuiContainer-maxWidthLg': {
      maxWidth: '100%',
    },
  },
  root: {
    backgroundColor: '#fff',
    // width: 500,
    borderRadius: '5px',
    minHeight: '80vh',
  },
})

class Dashboard extends Component {
  constructor(props) {
    super(props)
    this.state = {
      assetList: [],
      assetList1: [],
      isLoading: true,
      value: 0,
    }
  }
  
  componentDidMount = async () => {
    console.log("DASHBOARD EDIT WORKING")
    
    if (!window.ethereum) {
  console.log("MetaMask not found");
  return;
}

const web3 = new Web3(window.ethereum);
    let accounts = [];
try {
  accounts = await web3.eth.getAccounts();
} catch (error) {
  console.log("Error getting accounts:", error);
}
    await window.localStorage.setItem('web3account', accounts[0])
    this.setState({ account: accounts[0] })
   const networkId = await web3.eth.net.getId()

console.log("Detected Network:", networkId)
console.log("Available Networks:", Land.networks)

const LandData = Land.networks[networkId]
    if (LandData) {
      const landList = new web3.eth.Contract(Land.abi, LandData.address)
      await this.setState({ landList })
      this.getDetails()
this.getDetails1()
    } else {
      window.alert('Hello test.')
    }

    if (
      !window.localStorage.getItem('authenticated') ||
      window.localStorage.getItem('authenticated') === 'false'
    )
      this.props.history.push('/login')
    // const category=window.localStorage.getItem('category');
    this.setState({ isLoading: false })
   

   //try {
   // let res = await axios.get('http://localhost:4000/owner')
   // res = res.data
    //console.log(res)
    //this.setState({assetList: [...res]})
  // } catch (error) {
   // console.log(error)
   //}
  }

  async propertyDetails(property) {
    let details = await this.state.landList.methods
      .landInfoOwner(property)
      .call()
    try {
  const response = await fetch(`https://gateway.pinata.cloud/ipfs/${details[1]}`)
  const temp = await response.json()
  // ✅ FILTER ONLY CURRENT USER
  if (details[0] !== this.state.account) return;
  this.setState(prevState => ({
    assetList: [
      ...prevState.assetList,
      {
        property: property,
        uniqueID: details[1],
        name: temp.name,
        key: details[0],
        email: temp.email,
        contact: temp.contact,
        pan: temp.pan,
        occupation: temp.occupation,
        oaddress: temp.address,
        ostate: temp.state,
        ocity: temp.city,
        opostalCode: temp.postalCode,
        laddress: temp.laddress,
        lstate: temp.lstate,
        lcity: temp.lcity,
        lpostalCode: temp.lpostalCode,
        larea: temp.larea,
        lamount: details[2],
        forSale: details[3],     // ✅ correct
        price: details[4],       // ✅ correct
        requester: details[5],
        requestStatus: details[6],
        document: temp.document,
        images: temp.images,
      }
    ]
  }))
} catch (error) {
  console.error("IPFS Fetch Error:", error)
}
  }

  async propertyDetails1(property) {
    let details = await this.state.landList.methods
      .landInfoOwner(property)
      .call()
    try {
  const response = await fetch(`https://gateway.pinata.cloud/ipfs/${details[1]}`)
  const temp = await response.json()
  console.log("DETAILS:", details)
  if (
  details[0].toLowerCase() !== this.state.account.toLowerCase() &&
  details[3] === true
)
{
    this.setState(prevState => ({
      assetList1: [
        ...prevState.assetList1,
        {
          property: property,
          uniqueID: details[1],
          name: temp.name,
          key: details[0],
          email: temp.email,
          contact: temp.contact,
          pan: temp.pan,
          occupation: temp.occupation,
          oaddress: temp.address,
          ostate: temp.state,
          ocity: temp.city,
          opostalCode: temp.postalCode,
          laddress: temp.laddress,
          lstate: temp.lstate,
          lcity: temp.lcity,
          lpostalCode: temp.lpostalCode,
          larea: temp.larea,
          lamount: details[2],
          isGovtApproved: details[3],
          forSale: details[3],
          price: details[4],
          forSale: details[4],
          price: details[2],
          requester: details[5],
          requestStatus: details[6],
          document: temp.document,
          images: temp.images,
        }
      ]
    }))
  }
} catch (error) {
  console.error("IPFS Fetch Error:", error)
}
  }

  async getDetails() {
    this.setState({ assetList: [] })
    console.log("getDetails called")
    const properties = await this.state.landList.methods.getAllLands().call()
    for (let item of properties) {
      this.propertyDetails(item)
    }
  }
  async getDetails1() {
    this.setState({ assetList1: [] })
    console.log("getDetails1 called")
    const properties = await this.state.landList.methods.getAllLands().call()
    // console.log(properties)

    for (let item of properties) {
      this.propertyDetails1(item)
    }
  }
  handleChange = (event, newValue) => {
    this.setState({ value: newValue })
  }
  handleChangeIndex = (index) => {
    this.setState({ index })
  }
  render() {
    const { classes } = this.props
    return this.state.isLoading ? (
      <div style={{ position: 'absolute', top: '50%', left: '50%' }}>
        <CircularProgress />
      </div>
    ) : (
      <div className="profile-bg ">
        <div className={classes.container}>
          <Container style={{ marginTop: '40px' }}>
            <div className={classes.root}>
              <AppBar position="static" color="default" className="dashboard">
                <Tabs
                  value={this.state.value}
                  onChange={this.handleChange}
                  indicatorColor="primary"
                  textColor="primary"
                  variant="fullWidth"
                  aria-label="full width tabs example"
                >
                  <Tab label="My Properties" {...a11yProps(0)} />
                  <Tab label="Available Properties" {...a11yProps(1)} />
                  <Tab label="Register Land" {...a11yProps(2)} />
                </Tabs>
              </AppBar>
              {/* <SwipeableViews
        axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
        index={value}
        onChangeIndex={handleChangeIndex}
      > */}
              <TabPanel value={this.state.value} index={0}>
                <div style={{ marginTop: '60px' }}>
                  {/* <h2 style={{ textAlign: 'center' }}>My Properties</h2> */}
                  <Table assetList={this.state.assetList} />
                </div>
              </TabPanel>
              <TabPanel value={this.state.value} index={1}>
                <div style={{ marginTop: '60px' }}>
                  {/* <h2 style={{ textAlign: 'center' }}>Available Properties</h2> */}
                  <AvailableTable assetList={this.state.assetList1} />
                </div>
              </TabPanel>
              <TabPanel value={this.state.value} index={2}>
                <RegistrationForm />
              </TabPanel>

              {/* </SwipeableViews> */}
              {/* <Button
              style={{ marginTop: '30px' }}
              variant="contained"
              color="primary"
              onClick={() => this.props.history.push('/registration_form')}
            >
              Register Land
            </Button> */}
            </div>
          </Container>
        </div>
      </div>
    )
  }
}
export default withStyles(styles)(Dashboard)
