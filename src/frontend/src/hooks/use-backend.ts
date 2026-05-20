import { createActor } from "@/backend";
import type {
  CropThreshold,
  RiskInput,
  RiskResult,
  SoilProfile,
} from "@/types/soil";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

export function useSoilProfiles() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<SoilProfile[]>({
    queryKey: ["soilProfiles"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSoilProfiles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCropThresholds() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CropThreshold[]>({
    queryKey: ["cropThresholds"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCropThresholds();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCalculateRisk(input: RiskInput | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<RiskResult>({
    queryKey: ["calculateRisk", input],
    queryFn: async () => {
      if (!actor || !input) throw new Error("Missing actor or input");
      return actor.calculateRisk(input);
    },
    enabled: !!actor && !isFetching && !!input,
  });
}
