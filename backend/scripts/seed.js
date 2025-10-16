const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
dotenv.config();

const User = require('../models/User');
const Product = require('../models/Product');

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  await User.deleteMany({});
  await Product.deleteMany({});

  const adminPass = await bcrypt.hash('adminpass', 10);
  const userPass = await bcrypt.hash('userpass', 10);

  await User.create([
    { name: 'Admin', email: 'admin@coffee.local', password: adminPass, role: 'admin' },
    { name: 'Customer', email: 'user@coffee.local', password: userPass, role: 'user' },
  ]);

  const products = [
    { name: 'Espresso', description: 'Short, strong, and bold.', price: 2.5, image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348' },
    { name: 'Cappuccino', description: 'Espresso with steamed milk foam.', price: 3.5, image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { name: 'Latte', description: 'Smooth blend of espresso and milk.', price: 3.0, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93' },
    { name: 'Mocha', description: 'Chocolate flavored coffee delight.', price: 3.8, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { name: 'Iced Coffee', description: 'Chilled and refreshing.', price: 3.2, image: 'https://images.unsplash.com/photo-1527168027773-0cc8900b8d43' },
    { name: 'Cold Brew', description: 'Slow-steeped, smooth coffee.', price: 3.4, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93' },
    { name: 'Americano', description: 'Espresso with added hot water.', price: 2.8, image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096' },
    { name: 'Flat White', description: 'Velvety textured milk with espresso.', price: 3.6, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085' },
    { name: 'Macchiato', description: 'Espresso marked with foam.', price: 3.0, image: 'https://images.unsplash.com/photo-1534778101976-62847782c213' },
    { name: 'Cortado', description: 'Balanced espresso and milk.', price: 3.2, image: 'https://images.unsplash.com/photo-1527168027773-0cc8900b8d43' },
    { name: 'Affogato', description: 'Espresso over ice cream.', price: 4.0, image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994' },
    { name: 'Irish Coffee', description: 'Coffee with Irish whiskey.', price: 4.5, image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772' },
    { name: 'Turkish Coffee', description: 'Traditional finely ground coffee.', price: 3.5, image: 'https://images.unsplash.com/photo-1527168027773-0cc8900b8d43' },
    { name: 'Café au Lait', description: 'Coffee with steamed milk.', price: 3.3, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93' },
    { name: 'Ristretto', description: 'Short shot of espresso.', price: 2.7, image: 'https://images.unsplash.com/photo-1527168027773-0cc8900b8d43' },
    { name: 'Doppio', description: 'Double shot of espresso.', price: 3.0, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93' },
    { name: 'Frappuccino', description: 'Blended iced coffee drink.', price: 4.2, image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187' },
    { name: 'Café Bombón', description: 'Sweet Spanish coffee with condensed milk.', price: 3.9, image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772' },
  ];

  await Product.insertMany(products);
  console.log('✅ Database seeded with admin, user, and 18 coffee items.');
  process.exit();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});