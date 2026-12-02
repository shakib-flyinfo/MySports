import { useEffect, useState } from 'react';
import {
    espnService,
    type EspnEvent,
    type EspnLeague,
    type EspnSport,
} from '../services/espnService';

export interface FlattenedSportEvent extends EspnEvent {
    sportName: string;
    sportSlug: string;
    leagueName: string;
}

export function useSports() {
    const [sports, setSports] = useState<EspnSport[]>([]);
    const [events, setEvents] = useState<FlattenedSportEvent[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        let active = true;
        setLoading(true);

        espnService.getSportsDirectory().then((data: EspnSport[]) => {
            if (!active) return;
            setSports(data);

            const flat: FlattenedSportEvent[] = data.flatMap((s: EspnSport) =>
                s.leagues.flatMap((l: EspnLeague) =>
                    l.events.map((e: EspnEvent) => ({
                        ...e,
                        sportName: s.name,
                        sportSlug: s.slug,
                        leagueName: l.name,
                    }))
                )
            );

            setEvents(flat);
            setLoading(false);
        });

        return () => {
            active = false;
        };
    }, []);

    return { sports, events, loading };
}