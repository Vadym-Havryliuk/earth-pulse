import { Routes, Route} from "react-router-dom";
import { useState, useEffect } from 'react';

import Header from '../Elements/Header/Header';
import MapPage from "../Pages/MapPage/MapPage";
import TimelinePage from "../Pages/TimelinePage/TimelinePage";
import ComparePage from "../Pages/ComparePage/ComparePage";
import AlertsPage from "../Pages/AlertsPage/AlertsPage";
import ArchivePage from "../Pages/ArchivePage/ArchivePage";
import LearnPage from "../Pages/LearnPage/LearnPage";
import DataPage from "../Pages/DataPage/DataPage";
import EventPage from "../Pages/EventPage/EventPage";
import RegionPage from "../Pages/RegionPage/RegionPage";
import type { QuakeEvents } from "../../Servers/ExtraServer";
import EventsData from "../../Servers/ExtraServer";

import './App.css';

export type MapePageProps = {
	dark: boolean,
	quake: QuakeEvents[],
	timeAgo: (date: Date) => string,
	getDepth: (item: QuakeEvents) => string,
	getMagnitude: (item: QuakeEvents) => string,
	getColorBadge: (magnitude: number) => string | undefined,
	lastEvent: Date
};

export type EventPageProps = {
	dark: boolean,
	quake: QuakeEvents[],
	timeAgo: (date: Date) => string,
	getDepth: (item: QuakeEvents) => string,
	getMagnitude: (item: QuakeEvents) => string,
	getColorBadge: (magnitude: number) => string | undefined
}

export type TimelinePageProps = {
	dark: boolean,
	quake: QuakeEvents[],
	lastEvent: Date
}

export type ComparePageProps = {
	dark: boolean,
	quake: QuakeEvents[]
}

export type ArchivePageProps = {
	dark: boolean,
	quake: QuakeEvents[],
	timeAgo: (date: Date) => string,
	getMagnitude: (item: QuakeEvents) => string,
	getColorBadge: (magnitude: number) => string | undefined
}

export type RegionPageProps = {
	dark: boolean,
	quake: QuakeEvents[],
	regions: string[],
	timeAgo: (date: Date) => string,
	getDepth: (item: QuakeEvents) => string,
	getMagnitude: (item: QuakeEvents) => string,
	getColorBadge: (magnitude: number) => string | undefined
}

export type LearnPageProps = {
	dark: boolean
}

export type DataPageProps = {
	dark: boolean
}

export type AlertsPageProps = {
	dark: boolean
}

export type HeaderProps = {
	dark: boolean,
	toggleScreen: () => void
}

const { getData } = new EventsData();

function App() {
	const [events, setEvents] = useState<QuakeEvents[]>([]);
	const [dark, setDark] = useState<boolean>(false);
	const [lastEvent, setLastEvent] = useState<Date>(new Date());

	const regionKeywords: Record<string, string[]> = {
        'Японія': ['japan'], 
        'Індонезія': ['indonesia'], 
        'Чилі': ['chile'], 
        'Туреччина': ['turkey', 'ürkiye'], 
        'Нова Зеландія': ['new zealand'], 
        'Аляска': ['alaska', ', ak']
    };

	const regions: string[] = ['Японія', 'Індонезія', 'Чилі', 'Туреччина', 'Нова Зеландія', 'Аляска'];

	useEffect(() => {
		getData().then((list: QuakeEvents[]): void => {
			const wantedEvents = list.filter(item => {
				return regions.some(region => {
					return regionKeywords[region].some(word => {
						return item.place.toLowerCase().includes(word);
					});
				});
			});

			const impovedList = wantedEvents.map(item => {
				let name: string = '';

				for (let region of regions) {
					const isTrue: boolean = regionKeywords[region].some(word => {
						return item.place.toLowerCase().includes(word);
					});

					if (isTrue) {
						name = region;
						break;
					}
				}

				return {...item, place: name};
			});

			setEvents(impovedList);
		});
	}, []);

	useEffect(() => {
		if (dark) {
			document.body.style.backgroundColor = '#0a0d12';
		} else {
			document.body.style.backgroundColor = '#f6f4f1';
		}
	}, [dark])

	useEffect(() => {
		getData().then((item: any) => {
			setLastEvent(item[0].time);
		})
	}, []);

	const timeAgo = (date: Date): string => {
		const minutes: number = Math.floor((lastEvent.getTime() - date.getTime()) / 1000 / 60);

		if (minutes < 1) return "щойно";
		if (minutes < 60) return `${minutes} хв тому`;

		const hours: number = Math.floor(minutes / 60);

		if (hours < 24) return `${hours} год тому`;

		const days: number = Math.floor(hours / 24);

		return `${days} дн тому`;
	}

	const getDepth = (item: QuakeEvents): string => {
		const depth: string = `глибина ${Math.round(item.depth)} км`;
		return depth;
	}

	const getMagnitude = (item: QuakeEvents): string => {
		const magnitude: string = `M ${Number(item.magnitude).toFixed(1)}`;
		return magnitude;
	}

	const getColorBadge = (magnitude: number): string | undefined => {
		if (magnitude >= 6) return 'badge-4';
		if (magnitude < 6 && magnitude >= 5) return 'badge-3';
		if (magnitude < 5 && magnitude >= 4) return 'badge-2';
		if (magnitude < 4 && magnitude >= 2) return 'badge-1';
	}

	const toggleScreen = () => {
		setDark(dark => !dark);
	};

	return (
		<>
			<Header dark={dark} toggleScreen={toggleScreen}/>
			<Routes>
				<Route path="/" element={<MapPage 
					dark={dark}
					quake={events} 
					timeAgo={timeAgo}
					getDepth={getDepth}
					getMagnitude={getMagnitude}
					getColorBadge={getColorBadge}
					lastEvent={lastEvent}/>}/>
				<Route path="/timeline" element={<TimelinePage 
					quake={events}
					dark={dark}
					lastEvent={lastEvent}/>} />
				<Route path="/compare" element={<ComparePage 
					quake={events}
					dark={dark}/>} />
				<Route path="/alerts" element={<AlertsPage dark={dark}/>} />
				<Route path="/archive" element={<ArchivePage
					dark={dark} 
					quake={events} 
					timeAgo={timeAgo}
					getMagnitude={getMagnitude}
					getColorBadge={getColorBadge}/>} />
				<Route path="/learn" element={<LearnPage dark={dark}/>} />
				<Route path="/data" element={<DataPage dark={dark}/>} />
				<Route path="/events/:event" element={<EventPage
					dark={dark} 
					quake={events}
					timeAgo={timeAgo}
					getDepth={getDepth}
					getMagnitude={getMagnitude}
					getColorBadge={getColorBadge}/>} />
				<Route path="/region/:name" element={<RegionPage
					dark={dark}
					quake={events}
					regions={regions}
					timeAgo={timeAgo}
					getDepth={getDepth}
					getMagnitude={getMagnitude}
					getColorBadge={getColorBadge}/>} />
			</Routes>
		</>
	)
}

export default App
