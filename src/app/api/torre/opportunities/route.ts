/**
 * POST /api/torre/opportunities
 * Proxy endpoint for searching opportunities (jobs) from Torre API
 * This keeps API keys secure on the server side
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  searchTorreOpportunities,
} from '@/lib/apiClient';
import {
  OpportunitySearchRequest,
  OpportunitySearchQueryParams,
} from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { searchRequest, queryParams } = body as {
      searchRequest: OpportunitySearchRequest;
      queryParams?: OpportunitySearchQueryParams;
    };

    if (!searchRequest || !searchRequest.and) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid request: searchRequest.and is required',
        },
        { status: 400 }
      );
    }

    // Default query parameters
    const defaultQueryParams: OpportunitySearchQueryParams = {
      currency: 'USD',
      periodicity: 'hourly',
      lang: 'en',
      size: 10,
      contextFeature: 'job_feed',
    };

    const finalQueryParams = { ...defaultQueryParams, ...queryParams };

    console.log('[Opportunities API Route] Request received:');
    console.log('  Query Params:', finalQueryParams);
    console.log('  Search Request:', JSON.stringify(searchRequest, null, 2));

    // Search Torre opportunities
    const opportunities = await searchTorreOpportunities(
      searchRequest,
      finalQueryParams
    );

    console.log('[Opportunities API Route] Response:');
    console.log('  Opportunities count:', opportunities.length);
    console.log('  Opportunities:', JSON.stringify(opportunities, null, 2));

    return NextResponse.json({
      success: true,
      opportunities,
      count: opportunities.length,
    });
  } catch (error) {
    console.error('Error fetching Torre opportunities:', error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to fetch opportunities from Torre API',
      },
      { status: 500 }
    );
  }
}

