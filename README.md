# 🎬 Movie Graph Explorer

A demo web application backed by a **graph database (CognoDB/Neo4j)** that allows users to explore movies and actors, and discover recommendations based on co‑actor relationships.

---

## 📌 Use Case

The app helps users explore how actors are connected through movies. Instead of just listing films, it leverages graph traversal to show recommendations based on shared co‑actors. For example, searching for *Michael Caine* reveals movies he acted in alongside other actors, highlighting connections across the film industry.

---

## ❓ Why a Graph Database?

Relational databases struggle with multi‑hop relationships (e.g., “find movies where Actor A acted with Actor B, who also acted with Actor C”). Graph databases excel at this because:

- **Actors and Movies are naturally nodes**.
- **ACTED_IN relationships** connect them directly.
- Queries like “find all movies where Michael Caine acted with Anne Hathaway” are simple traversals.
- Multi‑hop queries (recommendations, co‑actor networks) are efficient and intuitive.

This use case demonstrates why graphs are ideal for modeling **connections and relationships** rather than flat tables.

---

## 🗂 Data Model Diagram


- **Actor** nodes: `{ name }`
- **Movie** nodes: `{ title, year, genre }`
- **ACTED_IN** relationships: connect actors to movies

Example:


---


---

## ⚙️ Setup & Run Instructions

### 1. Create CognoDB Instance
1. Sign up at [CognoDB Console](https://console.cognodb.com).
2. Create a free instance (c0 tier).
3. Copy the **Bolt URI** (e.g., `bolt+s://<instance-id>.databases.cognodb.cloud:7687`).
4. Save the generated password (shown once).

### 2. Configure Environment
Create a `.env` file in your backend:

```env
COGNODB_URI=bolt+s://<instance-id>.databases.cognodb.cloud:7687
COGNODB_USERNAME=cognodb
COGNODB_PASSWORD=<your-password>
PORT=4000

### 2.Frontend .env:
VITE_BACKEND_URI=http://localhost:4000

3. Install Dependencies
npm install

4. Seed Database
node scripts/seed.js

5. Run Backend
npm run dev

6. Run Frontend
cd frontend
npm run dev

Main Queries Explained

Find Movies by Actor
MATCH (a:Actor)
WHERE toLower(a.name) = toLower($actor)
MATCH (a)-[:ACTED_IN]->(m:Movie)
RETURN DISTINCT m.title, m.year, m.genre

Find Recommendations (Co‑Actor Overlap)
MATCH (a:Actor)
WHERE toLower(a.name) = toLower($actor)
MATCH (a)-[:ACTED_IN]->(m:Movie)<-[:ACTED_IN]-(co:Actor)
RETURN DISTINCT m.title, m.year, m.genre

