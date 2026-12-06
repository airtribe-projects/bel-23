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
+ isUnderMaintenenace: Boolean
+ displayPanel: DisplayPanel
<!-- ParkingSpot has floorId and Floor has ParkingSpotIds -->
<!--  -->
<!-- Put Floor Under Maintenece -->
-----------------------
putUnderMaintenance(): Boolean
removeFromMaintenence(): Boolean
isFloorFull(): Boolean
getAvaialableParkingSpot(SpotType): ParkingSpot
showAvailableSpots(): Void

-RelationShips-
* Composition (Strong HAS-A) with ParkingSpot (1 * M)

<!-- # DisplayPanel (Show available spots)
+ isFull: Boolean
+ Map: <SpotType, Number> 

+ UpdateAvilability(): void
 -->

# DisplayPanel (Show available spots) 
+ showMessage(message):void


# ParkingLot
+ id: Number
+ name: String
+ address: String
+ isClosed: Boolean
+ startTime: Date
+ endTime: Date
+ parkingFloors: [<ParkingFloor>]
+ capacity: Number
+ operatingDays: [String]
+ isUnderMaintainence: Boolean
+ entryGate: <EntryGate>
+ exitGate: <ExitGate>
+ displayPanel: <DisplayPanel>

----------------------------
+ parkVehicle(vehicle): ParkingTicket
+ unparkVehicle(PakingTicket): ParkingTicket
+ showParkingLotMessage(): void
+ isFull(): Boolean
+ putUnderMaintenance(): Boolean
+ removeFromMaintenence(): Boolean

----------Realationships----------
ParkingFloor: Compostion (Has-A), 1:M
EntryGate: Composition (Has-A), 1:1
ExitGate: Composition (Has-A), 1:1
DisplayPanel: Composition (Has-A), 1:1
Vehicle: Association
ParkingTicket: Association

# EntryGate

+ getSpotToParkOn(ParkingFloor, vehicleType): ParkingSpot
+ generateParkingTicket(vehicle, parkingSpot): ParkingTicket
- generateSpotTypeBasedOnVehicleType(vehicleType): SpotType

-----------Relationships----------
Uses-A with ParkingFloor, VehicleType, Vehicle, ParkingSpot

# ExitGate
+ paymentProcessor: PaymentProcessor
checkout(ParkingTicket): ParkingTicket

---------Relationships------------
ParkingTicket: Uses-A
PaymentProcessor : Has-A (Strong)


# ParkingTicket
id: String
entryTime: Date
exitTime: Date  
status: ENUM (S/UN)
barCode: 
vehicle: Vehicle
spot: ParkingSpot
totalAmoutn: Number
amountPaid: Number

----------------------
getters and setters for attributes
















