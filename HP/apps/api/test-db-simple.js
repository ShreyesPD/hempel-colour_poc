import postgres from 'postgres';

async function testConnection() {
  try {
    const sql = postgres({
      host: 'localhost',
      port: 5432,
      database: 'hempel_colour',
      username: 'hempel',
      password: 'hempel',
      max: 1,
    });
    
    const result = await sql`SELECT COUNT(*) as count FROM colours`;
    console.log('✅ Connection successful! Colours count:', result[0].count);
    
    await sql.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    process.exit(1);
  }
}

testConnection();
