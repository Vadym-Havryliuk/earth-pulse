export type QuakeEvents = {
    id: string,
    place: string,
    magnitude: number,
    time: Date,
    depth: number,
    lat: number,
    lon: number
}

export default class EventsData {
    getData = async (): Promise<QuakeEvents[]> => {
        const response = await fetch('../../query.json');

        if (!response.ok) {
            throw new Error("Помилка сервера: " + response.status);
        }

        const data = await response.json();

        return data.features.map((item: any): QuakeEvents => {
            return {
                id: item.id,
                place: item.properties.place,
                magnitude: item.properties.mag,
                time: new Date(item.properties.time),
                depth: item.geometry.coordinates[2],
                lat: item.geometry.coordinates[1],
                lon: item.geometry.coordinates[0]
            }
        }).filter((item: any): boolean => {
            return item.time >= data.features[0].properties.time - 30 * 24 * 60 * 60 * 1000;
        })
    }
}