export type QuakeEvent = {
    id: string,
    place: string,
    magnitude: number,
    time: Date,
    depth: number,
    lat: number,
    lon: number
}

export default class Events {
    BASE_URL: string = 'https://earthquake.usgs.gov/fdsnws/event/1/query';

    getEvents = async (): Promise<QuakeEvent[]> => {
        const start = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
        const url = `${this.BASE_URL}?format=geojson` +
            `&starttime=${start.toISOString()}` +
            `&minmagnitude=2`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Помилка сервера: " + response.status);
        }

        const data = await response.json();

        return data.features.map((item: any): QuakeEvent => {
            return {
                id: item.id,
                place: item.properties.place,
                magnitude: item.properties.mag,
                time: new Date(item.properties.time),
                depth: item.geometry.coordinates[2],
                lat: item.geometry.coordinates[1],
                lon: item.geometry.coordinates[0]
            }
        })
    }
}