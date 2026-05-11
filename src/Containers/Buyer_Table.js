import React, { Component } from 'react'
//import { makeStyles } from '@material-ui/core/styles'
import Paper from '@material-ui/core/Paper'
import Table from '@material-ui/core/Table'
import TableBody from '@material-ui/core/TableBody'
import TableCell from '@material-ui/core/TableCell'
import TableContainer from '@material-ui/core/TableContainer'
import TableHead from '@material-ui/core/TableHead'
//import TablePagination from '@material-ui/core/TablePagination'
import TableRow from '@material-ui/core/TableRow'
import { withStyles } from '@material-ui/core/styles'
import Button from '@material-ui/core/Button'
//import Grid from '@material-ui/core/Grid'
import Land from '../abis/LandRegistry.json'
import Dialog from '@material-ui/core/Dialog'
import DialogActions from '@material-ui/core/DialogActions'
import DialogContent from '@material-ui/core/DialogContent'
import DialogContentText from '@material-ui/core/DialogContentText'
import DialogTitle from '@material-ui/core/DialogTitle'
import Slide from '@material-ui/core/Slide'
import axios from 'axios'

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />
})
const columns = [
  { id: 'property', label: 'Property ID', minWidth: 100 },
  { id: 'name', label: 'Full Name', minWidth: 100 },

  {
    id: 'laddress',
    label: 'Land Details',
    minWidth: 170,
  },

  {
    id: 'lstate',
    label: 'State',
    minWidth: 100,
  },
  {
    id: 'lcity',
    label: 'City',
    minWidth: 100,
  },

  {
    id: 'lamount',
    label: 'Total Amount (in Rs)',
    minWidth: 100,
  },
  {
    id: 'document',
    label: 'Documents',
    minWidth: 100,
  },
  {
    id: 'images',
    label: 'Land Images',
    minWidth: 100,
  },
  {
    id: 'isGovtApproved',
    label: 'Status of Land Approval (by the Govt.)',
    minWidth: 100,
  },
  {
  id: 'buy',
  label: 'Buy Land',
  minWidth: 100,
}
]

const styles = (theme) => ({
  root: {
    width: '100%',
  },
})

class table extends Component {
  constructor(props) {
    super(props)
    this.state = {
      isLoading: true,
      images: [],
      open1: false,
    }
  }
  componentDidMount = async () => {
    const web3 = window.web3
    const accounts = await web3.eth.getAccounts()
    await window.localStorage.setItem('web3account', accounts[0])
    this.setState({ account: accounts[0] })
    const networkId = await web3.eth.net.getId()
    const LandData = Land.networks[networkId]
    if (LandData) {
      const landList = new web3.eth.Contract(Land.abi, LandData.address)
      this.setState({ landList })
    } else {
      window.alert('Token contract not deployed to detected network.')
    }
    const user = await this.state.landList.methods.getUser(accounts[0]).call()
    this.setState({
      uid: user[0],
      uname: user[1],
      ucontact: user[2],
      uemail: user[3],
      ucode: user[4],
      ucity: user[5],
      exist: user[6],
    })

  }

handleBuy = async (id) => {
  try {
    const contract = this.state.landList;

    // 🔥 STEP 1: GET FULL DATA FROM CONTRACT
    const landData = await contract.methods.land(id).call();

    console.log("BUY DEBUG FULL:");
    console.log("forSale:", landData.forSale);
    console.log("price:", landData.price);

    // ❌ STOP if not for sale
    if (!landData.forSale) {
      alert("This land is not marked for sale in contract");
      return;
    }

    // ❌ STOP if price invalid
    if (landData.price === "0") {
      alert("Invalid price in contract");
      return;
    }

    // 🔥 STEP 2: SEND EXACT VALUE
    await contract.methods.buyProperty(id).send({
      from: this.state.account,
      value: landData.price,
      gas: 1000000
    });

    alert("Land purchased!");
    window.location.reload();

  } catch (error) {
    console.error("BUY ERROR:", error);
    alert("Transaction failed");
  }
};
  handleViewImages = async (images) => {
    this.setState({ open1: true })

    if (images) {
      this.setState({
        images: images,
      })
    }
  }
  handleClose1 = () => {
    this.setState({ open1: false })
  }

  render() {
    const { classes } = this.props
    const { assetList } = this.props
    console.log("BUYER FINAL DATA:", assetList)
    return (
      <Paper className={classes.root}>
        {console.log(this.state)}
        <TableContainer className={classes.container}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    align={column.align}
                    style={{ minWidth: column.minWidth }}
                  >
                    <b>{column.label}</b>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {assetList.map((row, index) => {
                return (
                  <TableRow hover role="checkbox" key={row.code}>
                    {columns.map((column) => {
                      const value = row[column.id]
                      if (column.id === 'buy') {
  if (!row['forSale']) {
    return <TableCell key={column.id}>Not for sale</TableCell>;
  }

  return (
    <TableCell key={column.id}>
      <Button
        variant="contained"
        color="primary"
        onClick={() => this.handleBuy(row['property'])}
      >
        Buy
      </Button>
    </TableCell>
  );
}
                      return (
                        <TableCell key={column.id} align={column.align}>
                          {column.id === 'document' ? (
  <a href={row['document']} download>
    Download Document
  </a>
) : column.id === 'images' ? (
  <Button
    variant="contained"
    color="primary"
    onClick={() => this.handleViewImages(row['images'])}
  >
    View Images
  </Button>
) : (
  value
)}
                          
                        </TableCell>
                      )
                    })}
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </TableContainer>
        <Dialog
                            open={this.state.open1}
                            TransitionComponent={Transition}
                            keepMounted
                            onClose={this.handleClose1}
                            aria-labelledby="alert-dialog-slide-title"
                            aria-describedby="alert-dialog-slide-description"
                          >
                            <DialogTitle
                              id="alert-dialog-slide-title"
                              style={{ textAlign: 'center' }}
                            >
                              {'View Images'}
                            </DialogTitle>
                            <DialogContent>
                              <DialogContentText id="alert-dialog-slide-description">
                                {this.state.images.map((image) => (
                                  <img
                                    src={image}
                                    style={{
                                      height: '300px',
                                      width: '400px',
                                      margin: '10px',
                                    }}
                                  />
                                ))}
                              </DialogContentText>
                            </DialogContent>
                            <DialogActions>
                              <Button
                                onClick={this.handleClose1}
                                color="primary"
                              >
                                Close
                              </Button>
                            </DialogActions>
                          </Dialog>
      </Paper>
    )
  }
}
export default withStyles(styles)(table)
