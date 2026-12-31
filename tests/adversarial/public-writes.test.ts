import { afterEach, describe, expect, it, vi } from 'vitest';
import { POST as contestClaim } from '../../src/app/api/sabhas/[slug]/contest/route';
import { POST as importBundle } from '../../src/app/api/sabhas/route';
import { sabhaService } from '../../src/services/sabhaService';

const post = (body: unknown) =>
  new Request('http://localhost/api', { method: 'POST', body: JSON.stringify(body) });

const contest = () =>
  contestClaim(post({}), { params: Promise.resolve({ slug: 'any' }) });

describe('public writes without sign-in', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('rejects both write APIs in production before touching storage', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('ALLOW_PUBLIC_WRITES', '');
    const ingest = vi.spyOn(sabhaService, 'ingestBundle');
    const contested = vi.spyOn(sabhaService, 'contestClaim');

    for (const res of [await importBundle(post({})), await contest()]) {
      expect(res.status).toBe(403);
      expect((await res.json()).code).toBe('PUBLIC_WRITES_DISABLED');
    }
    expect(ingest).not.toHaveBeenCalled();
    expect(contested).not.toHaveBeenCalled();
  });

  it('lets requests through when explicitly enabled', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('ALLOW_PUBLIC_WRITES', 'true');

    // An empty body fails schema validation, which proves the guard passed.
    expect((await contest()).status).toBe(400);
  });
});
