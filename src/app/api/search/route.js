
export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const city = searchParams.get("q");

  if (!city) {
    return Response.json(
      { error: "City is required" },
      { status: 400 }
    );
  }

  const apiKey = process.env.WEATHER_API_KEY;

  const url = `https://api.weatherapi.com/v1/search.json?key=${apiKey}&q=${encodeURIComponent(city)}`;

  const response = await fetch(url);
  const data = await response.json();

  return Response.json(data);
}
