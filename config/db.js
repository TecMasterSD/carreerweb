const mongoose = require('mongoose');

const connectionDb =  async () => {
    await mongoose.connect(process.env.mongoo_url)
    console.log('monogDb Connection  secssfuley');

}
module.exports = connectionDb