3. Detail Design (30 minutes)
- Go entity by entity
- Identify the attributes of the entity
- Identify the behavious of the entity
- Identify the relationships with other entities

- Where to start? 
    - Top to Bottom Approach
        - Start with the biggest or most complex entity and figure out the related entity
    - Bottom to Top Approach
        - Start with the smallest entitiy and figure out the related entity

(KISS)
### Vehicle
+ registrationNumber: String; 
+ allocatedParkingSpot: Debatable 
* isVIP: Boolean
* type: ENUM("2W", "3W", "4W", "Bus", "Truck") 
--------------------------
+ gettersAndSetters()

<!-- Not needed can be moved to vehicle instead 
# VehicleType
* Size: S, M, L
* type: 2W, 3W, 4W, Bus, Truck -->

# ParkingSpot
+ isOccupied: Boolean
+ size: ENUM("S", "M", "L", "XL")
 <!-- or ENUM("2W", "3W", "4W", "Bus", "Truck") // Coupling -->
+ id: String; // Keep the FloorId in spot itself
+ isUnderMaintenenace: Boolean
-------------------
parkVehicle(vehicle):void 
unpaekVehicle(): void
putUnderMaintenance(): Boolean
removeFromMaintenence(): Boolean


### ParkingFloor
- ParkingSpots = [<ParkingSpot>]

<!-- ParkingSpot has floorId and Floor has ParkingSpotIds -->
<!--  -->
<!-- Put Floor Under Maintenece -->
