const express = require('express')
const router = express.Router()
const bcrypt = require('bcryptjs')
var User = require('../Model/User')
var Govt = require('../Model/Government_Registrar')
//var sms = require('../Api/send_sms')
//var mail = require('../Api/send_mail')
router.post('/signup', async (req, res) => {
  const { email, name, contact, password, walletAddress, city, postalCode } = req.body
  if (!email || !password || !walletAddress) {
  return res.status(400).json({
    message: 'Please fill all required fields'
  })
}
  try {
    let user = await User.findOne({
      email
    })
    if (user) {
      return res.status(400).json({
        message: 'User Already Exists',
      })
    }

let walletUser = await User.findOne({ walletAddress })
if (walletUser) {
  return res.status(400).json({
    message: 'Wallet already registered',
  })
}

    const salt = await bcrypt.genSalt(10)
const hashedPassword = await bcrypt.hash(password, salt)

user = new User({
  email,
  name,
  contact,
  password: hashedPassword,
  walletAddress,
  city,
  postalCode,
})

    await user.save()
    res.status(200).send('Thanks for registering!')
  } catch (err) {
    console.log(err.message)
    res.status(500).send('Error in Saving')
  }
})

router.post('/userlogin', async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) {
  return res.status(400).json({
    message: 'Please enter email and password'
  })
}
  try {
    let user = await User.findOne({ email })

    if (!user) {
      return res.status(400).json({ message: 'User not found' })
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(400).json({ message: 'Incorrect password' })
    }

res.status(200).json({
  message: 'Login successful',
  walletAddress: user.walletAddress,
  name: user.name,
  email: user.email
})

  } catch (err) {
    console.log(err.message)
    res.status(500).send('Server error')
  }
})

router.post('/register_govt', async (req, res) => {
  // Insert details straight into MongoDB
    try {
      
      const username="Delhi Government";
      const password="Delhi";
      const address="14, Darya Ganj , New Delhi";
      const contact="01123392027"
      const city="Delhi"
      let user = new Govt({
      username,
      password,
      address,
      contact,
      city,
    })
    const salt = await bcrypt.genSalt(10)
    user.password = await bcrypt.hash(password, salt)
    await user.save()
    res.status(200).send('Thanks for registering!')
  } catch (err) {
    console.log(err.message)
    res.status(500).send('Error in Saving')
  }       
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body
  try {
    let user = await Govt.findOne({
      username,
    })
    if (!user)
      return res.status(400).json({
        message: 'User Not Exist',
      })

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch)
      return res.status(400).json({
        message: 'Incorrect Password !',
      })
    var payload = { user: user }
    res.status(200).send('Govt login successful')
  } catch (e) {
    console.error(e)
    res.status(500).json({
      message: 'Server Error',
    })
  }
})


module.exports = router
