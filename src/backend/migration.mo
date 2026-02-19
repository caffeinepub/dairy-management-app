import Map "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Time "mo:core/Time";

module {
  type OldActor = {
    userData : Map.Map<Principal.Principal, UserProfile>;
    farmData : Map.Map<Principal.Principal, FarmDetails>;
    cattleData : Map.Map<Principal.Principal, List.List<OldCattleDetails>>;
  };

  type NewActor = {
    userData : Map.Map<Principal.Principal, UserProfile>;
    farmData : Map.Map<Principal.Principal, FarmDetails>;
    cattleData : Map.Map<Principal.Principal, List.List<NewCattleDetails>>;
  };

  type UserProfile = {
    name : Text;
  };

  type FarmDetails = {
    name : Text;
    location : Text;
    owner : ?Text;
    established : Time.Time;
    mainCrops : [Text];
    livestockTypes : [Text];
  };

  type OldCattleDetails = {
    id : Nat;
    breed : Text;
    age : Nat;
    healthStatus : Text;
    weight : Nat;
    gender : Text;
    bodyConditionScore : ?Nat; // 1-5
    identificationMethod : Text;
    origin : Text;
    acquisitionDate : Time.Time;
  };

  type NewCattleDetails = {
    id : Nat;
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

  public func run(old : OldActor) : NewActor {
    let newCattleData = old.cattleData.map<Principal.Principal, List.List<OldCattleDetails>, List.List<NewCattleDetails>>(
      func(_principal, oldCattleList) {
        oldCattleList.map<OldCattleDetails, NewCattleDetails>(
          func(oldCattle) {
            { oldCattle with earTagNumber = "legacy" };
          }
        );
      }
    );
    {
      old with
      cattleData = newCattleData;
    };
  };
};
