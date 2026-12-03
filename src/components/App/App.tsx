import { Routes, Route} from "react-router-dom";
import { useState, useEffect } from 'react';

import Header from '../Header/Header';
import MapPage from "../Pages/MapPage/MapPage";
import TimelinePage from "../Pages/TimelinePage/TimelinePage";
import ComparePage from "../Pages/ComparePage/ComparePage";
import AlertsPage from "../Pages/AlertsPage/AlertsPage";
import ArchivePage from "../Pages/ArchivePage/ArchivePage";
import LearnPage from "../Pages/LearnPage/LearnPage";
import DataPage from "../Pages/DataPage/DataPage";
import EventPage from "../Pages/EventPage/EventPage";
import RegionPage from "../Pages/RegionPage/RegionPage";
import type { QuakeEvent } from "../../Servers/Server";
import Events from "../../Servers/Server";

import './App.css';

export type MapePageProps = {
	quake: QuakeEvent[],
	timeAgo: (date: Date) => string,
	getDepth: (item: QuakeEvent) => string,
	getMagnitude: (item: QuakeEvent) => string,
	getColorBadge: (magnitude: number) => string | undefined,
	chooseFilter: (e: React.MouseEvent<HTMLButtonElement>) => void 
};

export type EventPageProps = {
	quake: QuakeEvent[]
};

export type TimelinePageProps = {
	quake: QuakeEvent[]
}

export type ComparePageProps = {
	quake: QuakeEvent[]
}

export type ArchivePageProps = {
	quake: QuakeEvent[],
	timeAgo: (date: Date) => string,
	getMagnitude: (item: QuakeEvent) => string,
	getColorBadge: (magnitude: number) => string | undefined
}

const { getEvents } = new Events();

function App() {
	const [events, setEvents] = useState<QuakeEvent[]>([]);

	useEffect(() => {
		getEvents().then((list: QuakeEvent[]): void => setEvents(list));
	}, []);

	const timeAgo = (date: Date): string => {
		const minutes: number = Math.floor((Date.now() - date.getTime()) / 1000 / 60);

		if (minutes < 1) return "щойно";
		if (minutes < 60) return `${minutes} хв тому`;

		const hours: number = Math.floor(minutes / 60);

		if (hours < 24) return `${hours} год тому`;

		const days: number = Math.floor(hours / 24);

		return `${days} дн тому`;
	}

	const getDepth = (item: QuakeEvent): string => {
		const depth: string = `глибина ${Math.round(item.depth)} км`;
		return depth;
	}

	const getMagnitude = (item: QuakeEvent): string => {
		const magnitude: string = `M ${Number(item.magnitude).toFixed(1)}`;
		return magnitude;
	}

	const getColorBadge = (magnitude: number): string | undefined => {
		if (magnitude >= 6) return 'badge-4';
		if (magnitude < 6 && magnitude >= 5) return 'badge-3';
		if (magnitude < 5 && magnitude >= 4) return 'badge-2';
		if (magnitude < 4 && magnitude >= 2) return 'badge-1';
	}

	return (
		<>
			<Header/>
			<Routes>
				<Route path="/" element={<MapPage 
					quake={events} 
					timeAgo={timeAgo}
					getDepth={getDepth}
					getMagnitude={getMagnitude}
					getColorBadge={getColorBadge}/>} />
				<Route path="/timeline" element={<TimelinePage quake={events}/>} />
				<Route path="/compare" element={<ComparePage quake={events}/>} />
				<Route path="/alerts" element={<AlertsPage/>} />
				<Route path="/archive" element={<ArchivePage 
					quake={events} 
					timeAgo={timeAgo}
					getMagnitude={getMagnitude}
					getColorBadge={getColorBadge}/>} />
				<Route path="/learn" element={<LearnPage/>} />
				<Route path="/data" element={<DataPage/>} />
				<Route path="/events/:event" element={<EventPage quake={events}/>} />
				<Route path="/region/:name" element={<RegionPage/>} />
			</Routes>
		</>
	)
}

export default App
