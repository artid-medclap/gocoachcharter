import { FleetVehicleCard } from "@/components/home/FleetVehicleCard";
import { fleet } from "@/data/fleet";
import { cn } from "@/lib/utils";

export function FleetRidesGrid() {
  return (
    <div className="mx-auto mt-8 grid max-w-7xl min-w-0 grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-6">
      {fleet.map((vehicle, index) => {
        const centeredRowClass =
          index === 3 ? "lg:col-start-2" : index === 4 ? "lg:col-start-4" : "";
        return (
          <div
            key={vehicle.id}
            className={cn("min-w-0 lg:col-span-2", centeredRowClass)}
          >
            <FleetVehicleCard vehicle={vehicle} />
          </div>
        );
      })}
    </div>
  );
}