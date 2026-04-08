const EIA_API_KEY = process.env.NEXT_PUBLIC_EIA_API_KEY;

export async function fetchElectricityPrices() {
  try {
    const res = await fetch(
      `https://api.eia.gov/v2/electricity/retail-sales/data/?api_key=${EIA_API_KEY}&frequency=monthly&data[0]=price&facets[sectorid][]=RES&sort[0][column]=period&sort[0][direction]=desc&length=12`
    );

    if (!res.ok) {
      throw new Error("Failed to fetch EIA data");
    }

    const data = await res.json();

    return data.response.data;
  } catch (error) {
    console.error("EIA API Error:", error);
    return [];
  }
}