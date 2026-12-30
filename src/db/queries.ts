import { sql } from 'drizzle-orm';
import type { NeonDatabase } from './client';

/**
 * Database-level recursive CTE cycle check mirroring src/domain/dag.ts.
 * Checks if targetNodeId can already reach sourceNodeId in the Sabha DAG.
 */
export async function wouldEdgeCreateCycleInDb(
  db: NeonDatabase,
  sabhaId: string,
  sourceNodeId: string,
  targetNodeId: string,
): Promise<boolean> {
  if (sourceNodeId === targetNodeId) {
    return true;
  }

  const result = await db.execute(sql`
    WITH RECURSIVE reach(node_id) AS (
      SELECT target_node_id
      FROM edges
      WHERE sabha_id = ${sabhaId} AND source_node_id = ${targetNodeId}
      UNION
      SELECT e.target_node_id
      FROM edges e
      INNER JOIN reach r ON e.source_node_id = r.node_id
      WHERE e.sabha_id = ${sabhaId}
    )
    SELECT 1 AS cycle_found
    FROM reach
    WHERE node_id = ${sourceNodeId}
    LIMIT 1
  `);

  return result.rows.length > 0;
}

/**
 * Ensures pg_trgm extension is active for zero-LLM duplicate claim hints.
 */
export async function ensureTrgmExtension(db: NeonDatabase): Promise<void> {
  await db.execute(sql`CREATE EXTENSION IF NOT EXISTS pg_trgm`);
}
