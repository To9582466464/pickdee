const { pool } = require('../config/database');

async function seed() {
  try {
    await pool.query(`
      INSERT INTO categories (name, slug, sort_order)
      VALUES
        ('ของใช้ในบ้าน', 'home-living', 1),
        ('เครื่องใช้ไฟฟ้า', 'electronics', 2),
        ('แฟชั่น', 'fashion', 3),
        ('ความงาม', 'beauty', 4),
        ('สุขภาพ', 'health', 5),
        ('อุปกรณ์ไอที', 'it-gadgets', 6),
        ('แม่และเด็ก', 'mom-baby', 7),
        ('อาหารและเครื่องดื่ม', 'food-drink', 8),
        ('สัตว์เลี้ยง', 'pets', 9),
        ('อื่น ๆ', 'other', 10)
      ON CONFLICT (slug) DO NOTHING
    `);
    console.log('Seed completed.');
  } finally {
    await pool.end();
  }
}
seed().catch((error) => {
  console.error('Seed failed:', error.message);
  process.exitCode = 1;
});
