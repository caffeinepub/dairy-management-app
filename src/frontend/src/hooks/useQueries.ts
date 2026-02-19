import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserProfile, FarmDetails, CattleDetails } from '../backend';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Farm Details Queries
export function useGetFarmDetails() {
  const { actor, isFetching } = useActor();

  return useQuery<FarmDetails | null>({
    queryKey: ['farmDetails'],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getFarmDetails();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetFarmDetails() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (farmDetails: FarmDetails) => {
      if (!actor) throw new Error('Actor not available');
      return actor.setFarmDetails(farmDetails);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['farmDetails'] });
    },
  });
}

// Cattle Management Queries
export function useGetAllCattle() {
  const { actor, isFetching } = useActor();

  return useQuery<CattleDetails[]>({
    queryKey: ['cattle'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCattle();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetCattleById(id: bigint | null) {
  const { actor, isFetching } = useActor();

  return useQuery<CattleDetails | null>({
    queryKey: ['cattle', id?.toString()],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getCattleById(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useAddCattle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (details: CattleDetails) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addCattle(details);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cattle'] });
    },
  });
}

export function useUpdateCattle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (details: CattleDetails) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateCattle(details);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cattle'] });
    },
  });
}

export function useDeleteCattle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (cattleId: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteCattle(cattleId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cattle'] });
    },
  });
}

export function useGetCattleByBreed(breed: string) {
  const { actor, isFetching } = useActor();

  return useQuery<CattleDetails[]>({
    queryKey: ['cattle', 'breed', breed],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCattleByBreed(breed);
    },
    enabled: !!actor && !isFetching && breed.length > 0,
  });
}
