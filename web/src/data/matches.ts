// web/src/data/matches.ts

// =====================================================
// Types
// =====================================================

export type TimelineStatus = "LIVE" | "UPCOMING" | "FINISHED";

export interface Team {
    name: string;
    logo: string;
    score: string;
}

export type MatchEventType = "goal" | "yellow" | "red" | "sub" | "wicket" | "info";

export interface MatchEvent {
    id: number;
    time: string;
    type: MatchEventType;
    player: string;
    team: "home" | "away" | "neutral";
    subIn?: string;
    detail?: string;
}

export interface MatchStat {
    label: string;
    home: number;
    away: number;
    homeVal: string;
    awayVal: string;
}

export interface Player {
    name: string;
    pos: string;
    num: number;
}

export interface TelemetryItem {
    label: string;
    value: string;
}

export interface Match {
    id: number;
    sport: string;
    league: string;
    status: TimelineStatus | string;
    minute: string;
    homeTeam: Team;
    awayTeam: Team;
    stadium?: string;
    referee?: string;
    kickoff?: string;
    timeline?: MatchEvent[];
    stats?: MatchStat[];
    lineups?: {
        home: Player[];
        away: Player[];
    };

    // Home page er jonno extra field
    dateKey: string;
    stageLabel: string;
    venue: string;
    keyMoment: string;
    subline: string;
    headline: string;
    summary: string;
    imageUrl: string;
    telemetry: TelemetryItem[];
    leadingSide?: "A" | "B";
    isLive?: boolean;
}

// =====================================================
// Data — Home page er jonno
// =====================================================

export const ALL_MATCHES: Match[] = [
    {
        id: 1,
        sport: "Football",
        league: "Premier League",
        status: "LIVE",
        minute: "68'",
        homeTeam: { name: "LIVERPOOL", logo: "/logos/liv.png", score: "2" },
        awayTeam: { name: "ARSENAL", logo: "/logos/ars.png", score: "1" },
        stadium: "ANFIELD",
        referee: "Michael Oliver",
        kickoff: "20:00",
        dateKey: "TODAY, FRI 14",
        stageLabel: "PREMIER LEAGUE",
        venue: "ANFIELD",
        keyMoment: "57' GOAL",
        subline: "57' · GOAL · SZOBOSZLAI (LIV) →",
        headline: "LIVERPOOL EDGE ARSENAL IN THRILLER",
        summary:
            "Liverpool hold a narrow lead at Anfield after Szoboszlai struck in the 57th minute as both sides push at high tempo.",
        imageUrl: "/public/match/liv-ars.jpg",
        telemetry: [
            { label: "MATCH CLOCK", value: "68'" },
            { label: "CURRENT SCORE", value: "2 - 1" },
            { label: "VENUE", value: "ANFIELD" },
            { label: "KEY MOMENT", value: "57' GOAL" },
        ],
        leadingSide: "A",
        isLive: true,
        timeline: [
            { id: 1, time: "57'", type: "goal", player: "Szoboszlai", team: "home" },
            { id: 2, time: "45'", type: "info", player: "Half Time", team: "neutral", detail: "1 - 0" },
            { id: 3, time: "23'", type: "yellow", player: "Rice", team: "away" },
        ],
        stats: [
            { label: "POSSESSION", home: 54, away: 46, homeVal: "54%", awayVal: "46%" },
            { label: "SHOTS", home: 12, away: 8, homeVal: "12", awayVal: "8" },
            { label: "ON TARGET", home: 6, away: 3, homeVal: "6", awayVal: "3" },
        ],
    },
    {
        id: 2,
        sport: "Cricket",
        league: "ICC T20 Series",
        status: "LIVE",
        minute: "16.4 OV",
        homeTeam: { name: "BANGLADESH", logo: "/logos/ban.png", score: "148/4" },
        awayTeam: { name: "INDIA", logo: "/logos/ind.png", score: "152/5" },
        stadium: "MIRPUR / DHAKA",
        referee: "—",
        kickoff: "19:00",
        dateKey: "TODAY, FRI 14",
        stageLabel: "ICC T20 SERIES",
        venue: "MIRPUR / DHAKA",
        keyMoment: "15.2 OV WICKET",
        subline: "15.2 OV · WICKET · HARDIK C & B →",
        headline: "T20 SHOWDOWN GOES DOWN TO FINAL OVERS",
        summary:
            "Tight death bowling and key middle-order breakthroughs keep the series contest balanced heading into the closing overs.",
        imageUrl: "/public/match/T20.jpg",
        telemetry: [
            { label: "OVERS PLAYED", value: "16.4 OV" },
            { label: "SCOREBOARD", value: "152/5" },
            { label: "TARGET / PAR", value: "148/4" },
            { label: "LATEST EVENT", value: "WICKET" },
        ],
        leadingSide: "B",
        isLive: true,
    },
    {
        id: 3,
        sport: "Basketball",
        league: "NBA Regular Season",
        status: "UPCOMING",
        minute: "—",
        homeTeam: { name: "BOSTON CELTICS", logo: "/logos/bos.png", score: "VS" },
        awayTeam: { name: "LA LAKERS", logo: "/logos/lal.png", score: "VS" },
        stadium: "TD GARDEN",
        referee: "—",
        kickoff: "07:00 AM",
        dateKey: "TODAY, FRI 14",
        stageLabel: "NBA REGULAR",
        venue: "TD GARDEN",
        keyMoment: "TIP-OFF 07:00",
        subline: "EASTERN VS WESTERN CONFERENCE →",
        headline: "CELTICS HOST LAKERS IN COAST-TO-COAST CLASH",
        summary:
            "Eastern and Western Conference contenders meet with perimeter pace, transition scoring, and key rotation matchups in focus.",
        imageUrl: "/public/match/basketball.jpg",
        telemetry: [
            { label: "TIP-OFF", value: "07:00 AM" },
            { label: "CONFERENCE", value: "EAST VS WEST" },
            { label: "ARENA", value: "TD GARDEN" },
            { label: "STATUS", value: "UPCOMING" },
        ],
    },
    {
        id: 4,
        sport: "Football",
        league: "UEFA Champions League",
        status: "FINISHED",
        minute: "FT",
        homeTeam: { name: "REAL MADRID", logo: "/logos/rma.png", score: "3" },
        awayTeam: { name: "BAYERN MUNICH", logo: "/logos/bay.png", score: "1" },
        stadium: "BERNABEU",
        referee: "Daniele Orsato",
        kickoff: "22:00",
        dateKey: "THU 13",
        stageLabel: "UCL KNOCKOUT",
        venue: "BERNABEU",
        keyMoment: "84' GOAL",
        subline: "84' · GOAL · VINICIUS JR. (RMA) →",
        headline: "REAL MADRID SEAL 3-1 STATEMENT WIN OVER BAYERN",
        summary:
            "Vinicius Jr. capped a clinical second-half counter-attack in the 84th minute to wrap up a decisive Champions League result.",
        imageUrl: "/public/match/realmadrid.jpg",
        telemetry: [
            { label: "FULL TIME", value: "FT" },
            { label: "FINAL SCORE", value: "3 - 1" },
            { label: "STADIUM", value: "BERNABEU" },
            { label: "CLINCHER", value: "84' VINI JR." },
        ],
        leadingSide: "A",
        timeline: [
            { id: 1, time: "84'", type: "goal", player: "Vinicius Jr.", team: "home" },
            { id: 2, time: "72'", type: "sub", player: "Musiala", team: "away", subIn: "Muller" },
            { id: 3, time: "57'", type: "goal", player: "Szoboszlai", team: "home" },
        ],
        stats: [
            { label: "POSSESSION", home: 48, away: 52, homeVal: "48%", awayVal: "52%" },
            { label: "SHOTS", home: 14, away: 10, homeVal: "14", awayVal: "10" },
            { label: "ON TARGET", home: 8, away: 4, homeVal: "8", awayVal: "4" },
        ],
    },
    {
        id: 5,
        sport: "Cricket",
        league: "Test Championship",
        status: "UPCOMING",
        minute: "—",
        homeTeam: { name: "ENGLAND", logo: "/logos/eng.png", score: "VS" },
        awayTeam: { name: "AUSTRALIA", logo: "/logos/aus.png", score: "VS" },
        stadium: "LORD'S",
        referee: "—",
        kickoff: "10:00 AM",
        dateKey: "SAT 15",
        stageLabel: "TEST CHAMPIONSHIP",
        venue: "LORD'S",
        keyMoment: "DAY 1 PITCH READY",
        subline: "DAY 1 PITCH & WEATHER REPORT READY →",
        headline: "ENGLAND AND AUSTRALIA GEAR UP FOR TEST BATTLE",
        summary:
            "Day 1 pitch conditions and morning seam movement are set to test top-order discipline in a high-stakes Test fixture.",
        imageUrl: "/public/match/cricet.jpg",
        telemetry: [
            { label: "START TIME", value: "10:00 AM" },
            { label: "FORMAT", value: "TEST MATCH" },
            { label: "GROUND", value: "LORD'S" },
            { label: "REPORT", value: "PITCH READY" },
        ],
    },
    {
        id: 6,
        sport: "Formula 1",
        league: "World Championship",
        status: "FINISHED",
        minute: "FT",
        homeTeam: { name: "MAX VERSTAPPEN", logo: "/logos/ver.png", score: "P1" },
        awayTeam: { name: "LANDO NORRIS", logo: "/logos/nor.png", score: "P2" },
        stadium: "SILVERSTONE",
        referee: "FIA",
        kickoff: "18:00",
        dateKey: "THU 13",
        stageLabel: "F1 GRAND PRIX",
        venue: "SILVERSTONE",
        keyMoment: "FASTEST LAP",
        subline: "OFFICIAL FIA CLASSIFICATION & LAP TELEMETRY →",
        headline: "VERSTAPPEN TAKES P1 AHEAD OF NORRIS IN P2",
        summary:
            "Tire strategy and late-stint pace separated the front-runners at the checkered flag with full lap telemetry logged.",
        imageUrl: "/public/match/raching.jpg",
        telemetry: [
            { label: "WINNER", value: "P1 VER" },
            { label: "RUNNER-UP", value: "P2 NOR" },
            { label: "CIRCUIT", value: "SILVERSTONE" },
            { label: "RESULT", value: "OFFICIAL" },
        ],
        leadingSide: "A",
    },
];