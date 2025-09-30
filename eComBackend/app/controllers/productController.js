const products = require('../utils/products');

const getProducts = (req, res) => {

    if (!products || products.length === 0) {
        return res.status(404).json({ message: 'No products found' });
    }
    res.status(200).json(products);
};

module.exports = { getProducts };
