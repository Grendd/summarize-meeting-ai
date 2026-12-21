"use client";

import { useEffect, useState } from "react";
import {
	readMeetingHistory,
	removeMeetingHistoryItem,
	saveMeetingHistory,
} from "@/lib/meeting-history";
import type { MeetingHistoryItem } from "@/lib/types/meeting-history";

export function useMeetingHistory() {
	const [history, setHistory] = useState<MeetingHistoryItem[]>([]);

	useEffect(() => {
		setHistory(readMeetingHistory());
	}, []);

	function addHistoryItem(item: MeetingHistoryItem) {
		setHistory(saveMeetingHistory(item));
	}

	function deleteHistoryItem(id: string) {
		setHistory(removeMeetingHistoryItem(id));
	}

	return { history, addHistoryItem, deleteHistoryItem };
}
