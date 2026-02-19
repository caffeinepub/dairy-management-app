import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface FarmDetails {
    livestockTypes: Array<string>;
    owner?: string;
    name: string;
    established: Time;
    mainCrops: Array<string>;
    location: string;
}
export type CattleId = bigint;
export type Time = bigint;
export interface CattleDetails {
    id: CattleId;
    age: bigint;
    weight: bigint;
    acquisitionDate: Time;
    origin: string;
    healthStatus: string;
    gender: string;
    breed: string;
    bodyConditionScore?: bigint;
    identificationMethod: string;
    earTagNumber: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addCattle(details: CattleDetails): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteCattle(cattleId: CattleId): Promise<void>;
    deleteFarmDetails(): Promise<void>;
    getAllCattle(): Promise<Array<CattleDetails>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCattleByAgeRange(minAge: bigint, maxAge: bigint): Promise<Array<CattleDetails>>;
    getCattleByBreed(breed: string): Promise<Array<CattleDetails>>;
    getCattleByEarTag(earTagNumber: string): Promise<CattleDetails | null>;
    getCattleById(id: CattleId): Promise<CattleDetails | null>;
    getFarmDetails(): Promise<FarmDetails | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    initializeAccessControl(): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    setFarmDetails(farmDetails: FarmDetails): Promise<void>;
    updateCattle(cattleDetails: CattleDetails): Promise<void>;
}
