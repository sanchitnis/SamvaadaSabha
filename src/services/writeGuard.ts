import { NextResponse } from 'next/server';

const DISABLED_MESSAGE =
  'Public contributions are paused until sign-in is available. Nothing was saved.';

/**
 * The write APIs have no authentication yet, so production rejects them unless
 * ALLOW_PUBLIC_WRITES=true. Local development and tests stay writable.
 */
export function rejectIfPublicWritesDisabled(): NextResponse | null {
  if (
    process.env.NODE_ENV !== 'production' ||
    process.env.ALLOW_PUBLIC_WRITES === 'true'
  ) {
    return null;
  }

  // `error` is read by the contest form, `errors` by the bundle import drawer.
  return NextResponse.json(
    {
      valid: false,
      code: 'PUBLIC_WRITES_DISABLED',
      error: DISABLED_MESSAGE,
      errors: [{ code: 'PUBLIC_WRITES_DISABLED', message: DISABLED_MESSAGE }],
    },
    { status: 403 },
  );
}
