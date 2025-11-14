const { vendorRegister, vendorLogin, getAllVendors,getVendorbyID } = require('../Controllers/vendorController');
const express = require('express');

const router = express.Router();

router.post('/register', vendorRegister);
router.post('/login', vendorLogin);

router.get('/all-vendors',getAllVendors);
router.get('/single-vendor/:id',getVendorbyID)

module.exports = router;