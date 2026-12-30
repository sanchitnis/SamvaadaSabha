import { NextResponse } from 'next/server';
import { getNeonDb } from '@/db/client';
import { sabhaService } from '@/services/sabhaService';

export async function GET() {
  const sabhas = await sabhaService.listSabhas();
  return NextResponse.json({
    status: 'ok',
    storage: getNeonDb() ? 'neon-postgres' : 'memory-seed',
    sabhaCount: sabhas.length,
  });
}
