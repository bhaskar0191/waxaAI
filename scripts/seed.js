import driver from '../backend/src/db.js';

async function seed() {
  const session = driver.session();
  try {
    await session.run(`
      CREATE (m1:Movie {title: "Inception", year: 2010, genre: "Sci-Fi"})
      CREATE (m2:Movie {title: "Interstellar", year: 2014, genre: "Sci-Fi"})
      CREATE (m3:Movie {title: "The Dark Knight", year: 2008, genre: "Action"})
      CREATE (m4:Movie {title: "The Prestige", year: 2006, genre: "Drama"})

      CREATE (a1:Actor {name: "Leonardo DiCaprio"})
      CREATE (a2:Actor {name: "Matthew McConaughey"})
      CREATE (a3:Actor {name: "Christian Bale"})
      CREATE (a4:Actor {name: "Anne Hathaway"})
      CREATE (a5:Actor {name: "Michael Caine"})

      CREATE (a1)-[:ACTED_IN]->(m1)
      CREATE (a2)-[:ACTED_IN]->(m2)
      CREATE (a3)-[:ACTED_IN]->(m3)
      CREATE (a3)-[:ACTED_IN]->(m4)
      CREATE (a4)-[:ACTED_IN]->(m2)
      CREATE (a4)-[:ACTED_IN]->(m3)
      CREATE (a5)-[:ACTED_IN]->(m2)
      CREATE (a5)-[:ACTED_IN]->(m3)
      CREATE (a5)-[:ACTED_IN]->(m1)
    `);
    console.log("Seed data loaded!");
  }catch (err) { 
    console.error("Error occurred while seeding data:", err);
  } finally {
    await session.close();
    await driver.close();
  }
}

seed();
