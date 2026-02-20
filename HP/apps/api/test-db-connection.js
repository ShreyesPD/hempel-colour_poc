import postgres from 'postgres';

const DATABASE_URL = 'postgresql://hempel:hempel@localhost:5432/hempel_colour';

async function testConnection() {
  console.log('Testing database connection...');
  console.log('Connection string:', DATABASE_URL);
  
  try {
    const sql = postgres(DATABASE_URL, {
      max: 1,
      debug: true,
    });
    
    const result = await sql`SELECT COUNT(*) as count FROM colours`;
    console.log('✅ Connection successful!');
    console.log('Colours count:', result[0].count);
    
    await sql.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Connection failed:', error);
    process.exit(1);
  }
}

testConnection();
