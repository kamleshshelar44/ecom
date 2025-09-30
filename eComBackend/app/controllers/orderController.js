
const placeOrder = (req, res) => {
 const { firstName, lastName, address, items = [], total } = req.body;

  if (!firstName || !lastName || !address) {
    return res.status(400).json({
      success: false,
      message: 'firstName, lastName and address are required.'
    });
  }

  const order = { firstName, lastName, address, items, total, createdAt: new Date() };
  console.log('New order received:', JSON.stringify(order, null, 2));

  return res.status(201).json({message: 'Order placed successfully.',data:order });
};


module.exports = { placeOrder};
