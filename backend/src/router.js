import driver from './db.js';
import { Router } from 'express';

const router = Router();

router.get('/recommendations/:actor', async (req, res) => {
  const { actor } = req.params;
  const session = driver.session();
  try {
   const result = await session.run(
  `MATCH (a:Actor)
   WHERE toLower(a.name) = toLower($actor)
   MATCH (a)-[:ACTED_IN]->(m:Movie)<-[:ACTED_IN]-(co:Actor)
   RETURN DISTINCT m.title AS title, m.year AS year, m.genre AS genre`,
  { actor }
);

    res.json(result.records.map(r => ({
      title: r.get('title'),
      year: r.get('year').toNumber(),
      genre: r.get('genre')
    })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    await session.close();
  }
});

export default router;
