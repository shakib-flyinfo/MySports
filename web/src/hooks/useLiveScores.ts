import { useCallback, useEffect, useMemo, useState } from 'react';
import {
    isMatchFinished,
    isMatchLive,
    isMatchUpcoming,
    matchService,
    type SportsMatch,
} from '../services/matchService';

export function useLiveScores(pollIntervalMs = 30000) {
    const [matches, setMatches] = useState<SportsMatch[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
    const [isConnected, setIsConnected] = useState<boolean>(true);

    const fetchMatches = useCallback(async (isBackground = false) => {
        try {
            if (!isBackground) setLoading(true);
            setError(null);
            const data = await matchService.getAllMatches('all');
            setMatches(data);
            setLastUpdated(new Date());
            setIsConnected(true);
        } catch {
            setError('Unable to load match updates right now.');
            setIsConnected(false);
        } finally {
            if (!isBackground) setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchMatches(false);

        if (pollIntervalMs <= 0) return;
        const timer = window.setInterval(() => {
            fetchMatches(true);
        }, pollIntervalMs);

        return () => window.clearInterval(timer);
    }, [fetchMatches, pollIntervalMs]);

    const liveMatches = useMemo(
        () => matches.filter((m) => isMatchLive(m.status)),
        [matches]
    );

    const upcomingMatches = useMemo(
        () => matches.filter((m) => isMatchUpcoming(m.status)),
        [matches]
    );

    const finishedMatches = useMemo(
        () => matches.filter((m) => isMatchFinished(m.status)),
        [matches]
    );

    return {
        matches,
        liveMatches,
        upcomingMatches,
        finishedMatches,
        loading,
        error,
        lastUpdated,
        isConnected,
        refresh: () => fetchMatches(false),
    };
}