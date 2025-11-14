const express  = require('express')
const productConstroller = require('../Controllers/productController');


const router = express.Router()

router.post('/add-product/:firmId',productConstroller.addProduct)
router.get('/:firmId/products',productConstroller.getproductByFirm)

router.get('/uploads/:imageName',(req,res)=>{
    const imageName = req.params.imageName;
    res.headersSent('Content-Type','image/jpeg')
    res.sendFile(Path.join(__dirname,'..','uploads',imageName))
});

router.delete('/:productId',productConstroller.deeleteProductById)

module.exports = router