/**
 * GET /api/torre/jobs
 * Proxy endpoint for searching people/organizations from Torre API
 * This keeps API keys secure on the server side
 * 
 * Query parameters:
 * - query: Search query (default: "Renan Peixoto")
 * - identityType: "person" or "organization" (default: "person")
 * - limit: Number of results (default: 10)
 */

import { NextRequest, NextResponse } from 'next/server';
import { searchTorreEntities } from '@/lib/apiClient';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('query') || 'Renan Peixoto';
    const identityType = (searchParams.get('identityType') as 'person' | 'organization') || 'person';
    // Ensure limit is at least 1 and at most 100 (reasonable bounds)
    const limit = Math.min(Math.max(parseInt(searchParams.get('limit') || '10', 10), 1), 100);

    // Search Torre entities
    const entities = await searchTorreEntities({
      query,
      identityType,
      limit,
      meta: true,
      excludeContacts: true,
    });

    return NextResponse.json({
      success: true,
      entities,
      count: entities.length,
    });
  } catch (error) {
    console.error('Error fetching Torre entities:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch entities from Torre API',
      },
      { status: 500 }
    );
  }
}

