// ────────────────────────────────────────────────
// Types of the data stored in data/discordless.sqlite
// ────────────────────────────────────────────────

export interface IFeatureStatus {
	status: 'available' | 'development' | 'missing' | 'unknown';
	note: string;
}

export interface IFeatureEntry {
	text: string;
	note: string;
}

export interface IDiscordData {
	textChannels: IFeatureStatus;
	voiceChannels: IFeatureStatus;
	videoChannels: IFeatureStatus;
	customRoles: IFeatureStatus;
	permissionManagement: IFeatureStatus;
	customEmojis: IFeatureStatus;
	screenSharing: IFeatureStatus;
	privateMessages: IFeatureStatus;
}

export interface ISecurityData {
	e2ee: IFeatureStatus;
	dataCollection: string;
}

export interface IOpenSourceData {
	status: 'available' | 'development' | 'missing' | 'unknown';
	note: string;
	repository: string;
}

export interface IUserData {
	amount: number;
	rating: number;
	ratingSum: number;
	ratingsCount: number;
}

export interface IDecentralizationData {
	status: 'available' | 'development' | 'missing' | 'unknown';
	note: string;
}

export interface ICountry {
	flag: string;
	name: string;
	note: string;
}

export interface INsfwData {
	status: 'open' | 'depends' | 'strict' | 'banned' | 'unknown';
	note: string;
}

export interface IAIData {
	text: string;
}

export interface IAppsData {
	windows: IFeatureStatus;
	macos: IFeatureStatus;
	linux: IFeatureStatus;
	ios: IFeatureStatus;
	android: IFeatureStatus;
	web: IFeatureStatus;
	xbox: IFeatureStatus;
	playstation: IFeatureStatus;
}

export interface IAlternativeData {
	pros: IFeatureEntry[];
	cons: IFeatureEntry[];
	warnings: IFeatureEntry[];
	discord: IDiscordData;
	security: ISecurityData;
	openSource: IOpenSourceData;
	users: IUserData;
	decentralization: IDecentralizationData;
	country: ICountry;
	nsfw: INsfwData;
	ai: IAIData;
	apps: IAppsData;
}

export interface AlternativeLean {
	_id: string;
	name: string;
	description: string;
	image: string;
	website: string;
	recommend: number;
	createdAt: string;
	updatedAt: string;
	data: IAlternativeData;
}
