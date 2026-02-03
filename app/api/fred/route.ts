import { NextRequest, NextResponse } from 'next/server';

const FRED_API_KEY = process.env.FRED_API_KEY;
const FRED_BASE_URL = 'https://api.stlouisfed.org/fred/series/observations';

interface FredObservation {
  date: string;
  value: string;
}

interface FredResponse {
  observations: FredObservation[];
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const seriesId = searchParams.get('series_id');
  const startDate = searchParams.get('observation_start');
  const endDate = searchParams.get('observation_end');
  const frequency = searchParams.get('frequency') || 'm'; // monthly by default

  if (!seriesId) {
    return NextResponse.json({ error: 'series_id is required' }, { status: 400 });
  }

  if (!FRED_API_KEY) {
    return NextResponse.json({ error: 'FRED_API_KEY not configured' }, { status: 500 });
  }

  try {
    const params = new URLSearchParams({
      series_id: seriesId,
      api_key: FRED_API_KEY,
      file_type: 'json',
      frequency: frequency,
    });

    if (startDate) params.append('observation_start', startDate);
    if (endDate) params.append('observation_end', endDate);

    const response = await fetch(`${FRED_BASE_URL}?${params.toString()}`);

    if (!response.ok) {
      throw new Error(`FRED API error: ${response.status}`);
    }

    const data: FredResponse = await response.json();

    // Transform and filter out missing values
    const observations = data.observations
      .filter((obs) => obs.value !== '.')
      .map((obs) => ({
        date: obs.date,
        value: parseFloat(obs.value),
      }));

    return NextResponse.json({ observations });
  } catch (error) {
    console.error('FRED API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch data from FRED' },
      { status: 500 }
    );
  }
}
