const sequelize = require('./data/db');
const Product = require('./module/product');
const User = require('./module/user');
const bcrypt = require('bcrypt');

async function syncDb() {
    try {
        // DB-dəki bütün modelləri sinxronizasiya edir
        await sequelize.sync({ force: true }); 
        console.log('Database sinxronizasiya olundu');

        // Admin istifadəçi yarat
        const hashedPassword = await bcrypt.hash('admin123', 10);
        await User.create({
            username: 'admin',
            password: hashedPassword,
            isAdmin: true
        });
        console.log('Admin istifadəçi yaradıldı: username=admin, password=admin123');
        
        process.exit(); // script bitdikdən sonra çıxır
    } catch (err) {
        console.error('DB sinxronizasiya xətası:', err);
        process.exit(1);
    }
}

syncDb();
