import driver from '../backend/src/db.js';

async function test() {
  const session = driver.session();
  try {
    const result = await session.run('RETURN 1+1 AS sum');
    console.log("Connection OK:", result.records[0].get('sum'));
  } catch (err) {
    console.error("Connection failed:", err.message);
  } finally {
    await session.close();
    await driver.close();
  }
}

test();
