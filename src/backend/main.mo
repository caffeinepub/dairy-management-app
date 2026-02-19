import AccessControl "authorization/access-control";
import Migration "migration";
import Array "mo:core/Array";
import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Nat "mo:core/Nat";

(with migration = Migration.run)
actor {
  // Core Types
  type AnimalId = Nat;
  type DietPlanId = Nat;
  type CattleId = Nat;
  type TreatmentId = Nat;
  type DoseId = Nat;
  type FeedTypeId = Nat;
  type FeedStockQuantity = Nat;

  type FeedNutritionContent = {
    carbohydrates : Nat;
    fats : Nat;
    protein : Nat;
    vitamins : Nat;
    minerals : Nat;
    fiber : Nat;
  };

  module FeedNutritionContent {
    public func compare(content1 : FeedNutritionContent, content2 : FeedNutritionContent) : Order.Order {
      Nat.compare(content1.carbohydrates, content2.carbohydrates);
    };
  };

  type Feed = {
    id : FeedTypeId;
    name : Text;
    nutrition : FeedNutritionContent;
    inventory : FeedStockQuantity;
    pricePerUnit : Nat;
    weightPerUnit : Nat;
  };

  module Feed {
    public func compare(feed1 : Feed, feed2 : Feed) : Order.Order {
      Nat.compare(feed1.id, feed2.id);
    };
  };

  // Cattle Management with Ear Tag Number
  type CattleDetails = {
    id : CattleId;
    breed : Text;
    age : Nat;
    healthStatus : Text;
    weight : Nat;
    gender : Text;
    bodyConditionScore : ?Nat; // 1-5
    identificationMethod : Text;
    origin : Text;
    acquisitionDate : Time.Time;
    earTagNumber : Text;
  };

  module CattleDetails {
    public func compare(details1 : CattleDetails, details2 : CattleDetails) : Order.Order {
      Nat.compare(details1.id, details2.id);
    };
  };

  type HealthBurdenDetails = {
    id : Nat;
    animalId : AnimalId;
    diagnosis : Text;
    severity : Text;
    onsetDate : Time.Time;
    resolved : Bool;
    treatment : Text;
  };

  module HealthBurdenDetails {
    public func compare(details1 : HealthBurdenDetails, details2 : HealthBurdenDetails) : Order.Order {
      Nat.compare(details1.id, details2.id);
    };
  };

  type VaccinationRecord = {
    id : Nat;
    animalId : AnimalId;
    vaccineName : Text;
    administrationDate : Time.Time;
    dosage : Text;
    administeredBy : Text;
    boosterDue : ?Time.Time;
  };

  module VaccinationRecord {
    public func compare(record1 : VaccinationRecord, record2 : VaccinationRecord) : Order.Order {
      Nat.compare(record1.id, record2.id);
    };
  };

  type Treatment = {
    id : TreatmentId;
    animalId : AnimalId;
    treatmentType : Text;
    startDate : Time.Time;
    durationDays : Nat;
    completed : Bool;
    medications : [Text];
    treatmentNotes : Text;
  };

  module Treatment {
    public func compare(treatment1 : Treatment, treatment2 : Treatment) : Order.Order {
      Nat.compare(treatment1.id, treatment2.id);
    };
  };

  type Dose = {
    id : DoseId;
    treatmentId : TreatmentId;
    medicationName : Text;
    doseAmount : Text;
    doseDate : Time.Time;
    administeredBy : Text;
  };

  module Dose {
    public func compare(dose1 : Dose, dose2 : Dose) : Order.Order {
      Nat.compare(dose1.id, dose2.id);
    };
  };

  type FeedType = {
    id : FeedTypeId;
    name : Text;
    nutrition : FeedNutritionContent;
    dailyRequirement : Nat;
    pricePerUnit : Nat;
  };

  module FeedType {
    public func compare(feedType1 : FeedType, feedType2 : FeedType) : Order.Order {
      Nat.compare(feedType1.id, feedType2.id);
    };
  };

  type DietPlan = {
    id : DietPlanId;
    name : Text;
    feedTypes : [FeedType];
    totalDailyRequirement : Nat;
    nutrientBalance : FeedNutritionContent;
    pricePerDay : Nat;
  };

  module DietPlan {
    public func compare(plan1 : DietPlan, plan2 : DietPlan) : Order.Order {
      Nat.compare(plan1.id, plan2.id);
    };
  };

  type Checkup = {
    id : Nat;
    animalId : AnimalId;
    checkupType : Text;
    scheduledDate : Time.Time;
    veterinarian : Text;
    checkupNotes : Text;
    completed : Bool;
  };

  module Checkup {
    public func compare(checkup1 : Checkup, checkup2 : Checkup) : Order.Order {
      Nat.compare(checkup1.id, checkup2.id);
    };
  };

  type MilkingRecord = {
    id : Nat;
    animalId : AnimalId;
    date : Time.Time;
    yield : Nat; // litters
    milkingNotes : Text;
  };

  module MilkingRecord {
    public func compare(record1 : MilkingRecord, record2 : MilkingRecord) : Order.Order {
      Nat.compare(record1.id, record2.id);
    };
  };

  type FeedTransaction = {
    id : Nat;
    feedType : FeedType;
    quantity : Nat;
    unitPrice : Nat;
    totalCost : Nat;
    transactionDate : Time.Time;
  };

  module FeedTransaction {
    public func compare(transaction1 : FeedTransaction, transaction2 : FeedTransaction) : Order.Order {
      Nat.compare(transaction1.id, transaction2.id);
    };
  };

  type Reminder = {
    id : Nat;
    reminderType : Text;
    reminderDate : Time.Time;
    recurring : Bool;
    reminderNotes : Text;
    completed : Bool;
  };

  module Reminder {
    public func compare(reminder1 : Reminder, reminder2 : Reminder) : Order.Order {
      Nat.compare(reminder1.id, reminder2.id);
    };
  };

  type UserProfile = {
    name : Text;
  };

  module UserProfile {
    public func compare(profile1 : UserProfile, profile2 : UserProfile) : Order.Order {
      Text.compare(profile1.name, profile2.name);
    };
  };

  type FarmDetails = {
    name : Text;
    location : Text;
    owner : ?Text;
    established : Time.Time;
    mainCrops : [Text];
    livestockTypes : [Text];
  };

  module FarmDetails {
    public func compare(details1 : FarmDetails, details2 : FarmDetails) : Order.Order {
      Text.compare(details1.name, details2.name);
    };
  };

  let userData = Map.empty<Principal, UserProfile>();
  let farmData = Map.empty<Principal, FarmDetails>();
  let cattleData = Map.empty<Principal, List.List<CattleDetails>>();

  let accessControlState = AccessControl.initState();

  public shared ({ caller }) func initializeAccessControl() : async () {
    AccessControl.initialize(accessControlState, caller);
  };

  public query ({ caller }) func getCallerUserRole() : async AccessControl.UserRole {
    AccessControl.getUserRole(accessControlState, caller);
  };

  public shared ({ caller }) func assignCallerUserRole(user : Principal, role : AccessControl.UserRole) : async () {
    AccessControl.assignRole(accessControlState, caller, user, role);
  };

  public query ({ caller }) func isCallerAdmin() : async Bool {
    AccessControl.isAdmin(accessControlState, caller);
  };

  public shared ({ caller }) func setFarmDetails(farmDetails : FarmDetails) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update farm details");
    };
    farmData.add(caller, farmDetails);
  };

  public query ({ caller }) func getFarmDetails() : async ?FarmDetails {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view farm details");
    };
    farmData.get(caller);
  };

  public shared ({ caller }) func deleteFarmDetails() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete farm details");
    };
    farmData.remove(caller);
  };

  // Cattle Management
  public shared ({ caller }) func addCattle(details : CattleDetails) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add cattle");
    };
    let existingCattle = switch (cattleData.get(caller)) {
      case (?cattleList) {
        cattleList;
      };
      case (null) {
        List.empty<CattleDetails>();
      };
    };
    let duplicates = existingCattle.filter(
      func(c) { c.earTagNumber == details.earTagNumber }
    );
    if (duplicates.size() > 0) {
      Runtime.trap("Ear Tag Number must be unique");
    };
    existingCattle.add(details);
    cattleData.add(caller, existingCattle);
  };

  public query ({ caller }) func getAllCattle() : async [CattleDetails] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view cattle");
    };
    switch (cattleData.get(caller)) {
      case (?cattleList) {
        cattleList.toArray();
      };
      case (null) {
        [];
      };
    };
  };

  public query ({ caller }) func getCattleById(id : CattleId) : async ?CattleDetails {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view cattle");
    };
    let allCattle = switch (cattleData.get(caller)) {
      case (?cattleList) {
        cattleList.toArray();
      };
      case (null) {
        return null;
      };
    };
    allCattle.find(func(c) { c.id == id });
  };

  public shared ({ caller }) func updateCattle(cattleDetails : CattleDetails) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update cattle");
    };
    let currentCattle = switch (cattleData.get(caller)) {
      case (?cattleList) { cattleList.toArray() };
      case (null) { [] };
    };
    let duplicates = currentCattle.filter(
      func(c) {
        c.earTagNumber == cattleDetails.earTagNumber and c.id != cattleDetails.id;
      }
    );
    if (duplicates.size() > 0) {
      Runtime.trap("Ear Tag Number must be unique");
    };
    var updated = false;
    let newCattleArray = currentCattle.map(
      func(existingCattle) {
        if (existingCattle.id == cattleDetails.id) {
          updated := true;
          cattleDetails;
        } else { existingCattle };
      }
    );
    if (updated) {
      cattleData.add(caller, List.fromArray<CattleDetails>(newCattleArray));
    };
  };

  public shared ({ caller }) func deleteCattle(cattleId : CattleId) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete cattle");
    };
    let currentCattle = switch (cattleData.get(caller)) {
      case (?cattleList) { cattleList.toArray() };
      case (null) { return };
    };
    let filteredCattle = currentCattle.filter(
      func(cattle) { cattle.id != cattleId }
    );
    cattleData.add(caller, List.fromArray<CattleDetails>(filteredCattle));
  };

  public query ({ caller }) func getCattleByEarTag(earTagNumber : Text) : async ?CattleDetails {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view cattle");
    };
    let allCattle = switch (cattleData.get(caller)) {
      case (?cattleList) { cattleList };
      case (null) { return null };
    };
    allCattle.values().find(
      func(cattle) { cattle.earTagNumber == earTagNumber }
    );
  };

  public query ({ caller }) func getCattleByBreed(breed : Text) : async [CattleDetails] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view cattle");
    };
    let allCattle = switch (cattleData.get(caller)) {
      case (?cattleList) { cattleList.toArray() };
      case (null) { return [] };
    };
    allCattle.filter(
      func(cattle) { cattle.breed == breed },
    );
  };

  public query ({ caller }) func getCattleByAgeRange(minAge : Nat, maxAge : Nat) : async [CattleDetails] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view cattle");
    };
    let allCattle = switch (cattleData.get(caller)) {
      case (?cattleList) { cattleList.toArray() };
      case (null) { return [] };
    };
    allCattle.filter(
      func(cattle) { cattle.age >= minAge and cattle.age <= maxAge },
    );
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userData.add(caller, profile);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userData.get(user);
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userData.get(caller);
  };
};
