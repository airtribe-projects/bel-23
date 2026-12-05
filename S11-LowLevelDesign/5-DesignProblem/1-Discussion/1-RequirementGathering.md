1. Kind of Parking Lot? We are designing a software to manage parking lot. The parking lot could be anything
2. Type of Vehicle? Bike, cycle, auto, car, bus, truck, VIP
3. How much space? Depends on the parking lot
4. Support different size of Parking Spots: Yes
5. Can the spots be seggregated? No
6. Should the system generate Tickets? Yes
7. Display System: Yes
8. Should we suppport multi level parking: Yes
9. Isolated Parking Lot Software: One instance doesn't know about other
10. Payment Processing: Online Payment Methods
    * Stamping on existing Ticket
11. Should there be markings: Yes, How would you implement it in software?
    * 
12. Spot Allocation: Yes, depends
13. Admin: User Management? No.
14. Advance Spot reservation: Good feature, No. 
15. Valet Parking: No
16. Payment: --> Strategy Pattern
    * Charges depend on parking spot size: Y
    * Depends on Time: Y
    * Hourly pass
    * Daily pass
    * Weekly Pass
    * Monthly Pass
    * Discount
    * ... Milions 
17. Display Spot Occupancy? 
    * Display at spot level
    * Display at aggregate level
18. Spot are assigned on entry and removed on exit
19. Prebooking: No
20. Specific Spot for a vehicle: No
21. Can we support automatic number plate recognition?? Yes
22. Maintenance:
    * Parking Lot Level: Yes
    * Spot: Yes
23. EV? Not support it. 
24. Spot is assigned when a vehicle enters the parking Lot. Unassigned when one leaves to PL. Same as 18. 
25. Multiple Entry / Exit? (Most liked interviewer question) --> Concurrency (JS)
26. Single Entry and exit


Entities: 
Vehicle
VechicleType?
ParkingLot
ParkingSpot
ParkingSpotType?
ParkingFloor
EntryGate
ExitGate
Ticket
PaymentProcessor
DisplayPanel
Maintenence: Should this be an entity? 
PricingSystem


