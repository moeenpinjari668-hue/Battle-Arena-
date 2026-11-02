export type Tournament = {
id: string; title: string; type: string; category: "BR" | "Clash Squad" | "Lone Wolf" | "One Tap";
map: string; fee: number; prize: number; perKill: number; slots: number; filled: number; time: string; hue: number;
};

const raw: Omit<Tournament, "id">[] = [
{ title: "Duo BR Full Map", type: "Duo", category: "BR", map: "Bermuda", fee: 20, prize: 800, perKill: 10, slots: 48, filled: 31, time: "Today, 6:00 PM", hue: 205 },
{ title: "Solo Survival", type: "Solo", category: "BR", map: "Bermuda", fee: 10, prize: 500, perKill: 5, slots: 48, filled: 40, time: "Today, 7:00 PM", hue: 295 },
{ title: "CS 2v2 One Tap", type: "2v2", category: "One Tap", map: "Clash Squad", fee: 30, prize: 100, perKill: 0, slots: 4, filled: 2, time: "Today, 7:30 PM", hue: 25 },
{ title: "1v1 Clash Squad", type: "1v1", category: "Clash Squad", map: "Clash Squad", fee: 25, prize: 45, perKill: 0, slots: 2, filled: 1, time: "Today, 8:00 PM", hue: 160 },
{ title: "2v2 Clash Squad", type: "2v2", category: "Clash Squad", map: "Clash Squad", fee: 40, prize: 150, perKill: 0, slots: 4, filled: 3, time: "Today, 8:30 PM", hue: 250 },
{ title: "1v1 Lone Wolf", type: "1v1", category: "Lone Wolf", map: "Lone Wolf", fee: 20, prize: 36, perKill: 0, slots: 2, filled: 0, time: "Today, 9:00 PM", hue: 330 },
{ title: "2v2 Lone Wolf", type: "2v2", category: "Lone Wolf", map: "Lone Wolf", fee: 35, prize: 130, perKill: 0, slots: 4, filled: 2, time: "Today, 9:30 PM", hue: 190 },
{ title: "CS 1v1 One Tap", type: "1v1", category: "One Tap", map: "Clash Squad", fee: 15, prize: 27, perKill: 0, slots: 2, filled: 1, time: "Today, 10:00 PM", hue: 60 },
{ title: "Solo Survival", type: "Solo", category: "BR", map: "Purgatory", fee: 15, prize: 600, perKill: 6, slots: 48, filled: 22, time: "Tomorrow, 5:00 PM", hue: 280 },
{ title: "Squad BR Full Map", type: "Squad", category: "BR", map: "Kalahari", fee: 60, prize: 1500, perKill: 12, slots: 48, filled: 36, time: "Tomorrow, 6:00 PM", hue: 140 },
{ title: "Duo BR Full Map", type: "Duo", category: "BR", map: "Alpine", fee: 20, prize: 800, perKill: 10, slots: 48, filled: 12, time: "Tomorrow, 7:00 PM", hue: 215 },
{ title: "4v4 Clash Squad", type: "4v4", category: "Clash Squad", map: "Clash Squad", fee: 80, prize: 300, perKill: 0, slots: 8, filled: 4, time: "Tomorrow, 8:00 PM", hue: 10 },
{ title: "Headshot Only 1v1", type: "1v1", category: "One Tap", map: "Clash Squad", fee: 20, prize: 36, perKill: 0, slots: 2, filled: 1, time: "Tomorrow, 8:30 PM", hue: 300 },
{ title: "Solo Survival Night", type: "Solo", category: "BR", map: "NeXTerra", fee: 10, prize: 450, perKill: 5, slots: 48, filled: 18, time: "Tomorrow, 10:00 PM", hue: 230 },
{ title: "3v3 Lone Wolf", type: "3v3", category: "Lone Wolf", map: "Lone Wolf", fee: 30, prize: 160, perKill: 0, slots: 6, filled: 3, time: "Wed, 7:00 PM", hue: 175 },
];
export const tournaments: Tournament[] = raw.map((t, i) => ({ ...t, id: String(i + 1) }));
export const categories = ["All", "BR", "Clash Squad", "Lone Wolf", "One Tap"] as const;

export const players = [
"Shadow Viper", "Neon Raider", "Ghost Hunter", "Blaze King", "Silent Storm", "Iron Fang", "Nova Strike",
"Crimson Hawk", "Frost Byte", "Rapid Ace", "Venom Pro", "Titan Rush", "Echo Sniper", "Dark Pulse", "Zero Lag",
].map((name, i) => ({ rank: i + 1, name, wins: 142 - i * 8, kills: 2310 - i * 131, points: 9850 - i * 540 }));

export const user = { first: "Mohin", last: "Gaming", uid: "BA-58201947", mobile: "+91 98XXX XX210", email: "mohin.demo@example.com", joined: 47, balance: 1250, referral: "MOHIN50" };

export type Tx = { id: number; kind: "Deposit" | "Withdrawal" | "Debit"; label: string; amount: number; date: string; status: "Success" | "Pending" | "Failed" };
export const walletHistory: Tx[] = [
{ id: 1, kind: "Deposit", label: "Coins added (demo)", amount: 500, date: "02 Nov 2026", status: "Success" },
{ id: 2, kind: "Debit", label: "Entry: Duo BR Full Map", amount: -20, date: "01 Nov 2026", status: "Success" },
{ id: 3, kind: "Deposit", label: "Demo winnings: 1v1 Clash Squad", amount: 45, date: "31 Oct 2026", status: "Success" },
{ id: 4, kind: "Withdrawal", label: "Withdrawal request (demo)", amount: -300, date: "30 Oct 2026", status: "Pending" },
{ id: 5, kind: "Debit", label: "Entry: Solo Survival", amount: -10, date: "29 Oct 2026", status: "Success" },
{ id: 6, kind: "Deposit", label: "Coins added (demo)", amount: 200, date: "27 Oct 2026", status: "Failed" },
{ id: 7, kind: "Withdrawal", label: "Withdrawal (demo)", amount: -150, date: "25 Oct 2026", status: "Success" },
];

export const notifications = [
{ title: "Room ID released", body: "Placeholder: Room ID for Duo BR Full Map will appear here 15 min before start.", time: "10 min ago" },
{ title: "New tournament added", body: "Placeholder: Squad BR Full Map — Kalahari is now open for registration.", time: "1 hr ago" },
{ title: "Referral bonus (demo)", body: "Placeholder: A friend joined with your code. Demo reward credited.", time: "3 hr ago" },
{ title: "Result published", body: "Placeholder: Results for 1v1 Clash Squad are now available.", time: "Yesterday" },
{ title: "Maintenance notice", body: "Placeholder: Scheduled maintenance announcement text.", time: "2 days ago" },
{ title: "Weekly leaderboard", body: "Placeholder: The weekly leaderboard has been reset.", time: "5 days ago" },
];

export const DISCLAIMER = "This is a sample demo app. No real tournaments, payments, deposits, withdrawals, or prizes are being processed.";
