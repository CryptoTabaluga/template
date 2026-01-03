/**
 * External API client for Torre
 * This module handles secure API calls to Torre's external services.
 * API keys are stored in environment variables and never exposed to the client.
 */

import {
  TorreEntity,
  TorreSearchRequest,
  OpportunitySearchRequest,
  OpportunitySearchQueryParams,
  Opportunity,
} from './types';

const TORRE_API_BASE_URL = 'https://torre.ai/api';
const TORRE_SEARCH_API_BASE_URL = 'https://search.torre.co';

/**
 * Searches for people and organizations using Torre's search stream API
 * @param searchRequest - Search parameters
 * @returns Promise resolving to an array of TorreEntity objects
 */
export async function searchTorreEntities(
  searchRequest: TorreSearchRequest
): Promise<TorreEntity[]> {
  try {
    const response = await fetch(
      `${TORRE_API_BASE_URL}/entities/_searchStream`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: searchRequest.query,
          identityType: searchRequest.identityType,
          limit: searchRequest.limit || 10,
          meta: searchRequest.meta ?? true,
          excludeContacts: searchRequest.excludeContacts ?? true,
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[Torre API] Error response:', response.status, errorText);
      throw new Error(
        `Torre API error: ${response.status} - ${errorText || response.statusText}`
      );
    }

    // The API returns a stream of JSON objects, one per line
    const text = await response.text();
    const entities: TorreEntity[] = [];
    const limit = searchRequest.limit || 10;

    if (text.trim()) {
      // Split by newlines and parse each JSON object
      const lines = text.trim().split('\n');
      for (const line of lines) {
        // Stop if we've reached the limit
        if (entities.length >= limit) {
          break;
        }
        
        if (line.trim()) {
          try {
            const entity = JSON.parse(line) as TorreEntity;
            entities.push(entity);
          } catch (parseError) {
            console.warn('[Torre API] Failed to parse line:', line);
          }
        }
      }
    }

    // Ensure we never return more than the requested limit
    return entities.slice(0, limit);
  } catch (error) {
    console.error('[Torre API] Request failed:', error);
    throw error;
  }
}

/**
 * Default search for people (for backward compatibility)
 * @param query - Search query string
 * @param limit - Maximum number of results
 * @returns Promise resolving to an array of TorreEntity objects
 */
export async function searchTorrePeople(
  query: string = 'Renan Peixoto',
  limit: number = 10
): Promise<TorreEntity[]> {
  return searchTorreEntities({
    query,
    identityType: 'person',
    limit,
    meta: true,
    excludeContacts: true,
  });
}

/**
 * Searches for opportunities (jobs) using Torre's search API
 * @param searchRequest - Search filters in the request body
 * @param queryParams - Query parameters (currency, periodicity, lang, size, contextFeature)
 * @returns Promise resolving to an array of Opportunity objects
 */
export async function searchTorreOpportunities(
  searchRequest: OpportunitySearchRequest,
  queryParams: OpportunitySearchQueryParams = {}
): Promise<Opportunity[]> {
  try {
    // Build query string
    const params = new URLSearchParams();
    if (queryParams.currency) params.append('currency', queryParams.currency);
    if (queryParams.periodicity) params.append('periodicity', queryParams.periodicity);
    if (queryParams.lang) params.append('lang', queryParams.lang);
    if (queryParams.size) params.append('size', queryParams.size.toString());
    if (queryParams.contextFeature) params.append('contextFeature', queryParams.contextFeature);

    const queryString = params.toString();
    const url = `${TORRE_SEARCH_API_BASE_URL}/opportunities/_search${queryString ? `?${queryString}` : ''}`;

    console.log('[Torre Opportunities API] Making request:');
    console.log('  URL:', url);
    console.log('  Method: POST');
    console.log('  Query Params:', Object.fromEntries(params.entries()));
    console.log('  Request Body:', JSON.stringify(searchRequest, null, 2));

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(searchRequest),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[Torre Opportunities API] Error response:', response.status, errorText);
      throw new Error(
        `Torre Opportunities API error: ${response.status} - ${errorText || response.statusText}`
      );
    }

    const data = await response.json();
    
    console.log('[Torre Opportunities API] Response received:');
    console.log('  Status:', response.status);
    console.log('  Response Data:', JSON.stringify(data, null, 2));
    
    // The API returns results in a 'results' array
    const opportunities: Opportunity[] = data.results || [];

    // Limit results if size parameter is provided
    const limit = queryParams.size || 10;
    const limitedOpportunities = opportunities.slice(0, limit);
    
    console.log('[Torre Opportunities API] Processed opportunities:');
    console.log('  Total from API:', opportunities.length);
    console.log('  Limited to:', limit);
    console.log('  Returning:', limitedOpportunities.length);
    
    return limitedOpportunities;
  } catch (error) {
    console.error('[Torre Opportunities API] Request failed:', error);
    throw error;
  }
}
