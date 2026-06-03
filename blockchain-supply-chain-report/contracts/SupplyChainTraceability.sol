// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title SupplyChainTraceability
/// @notice Smart contract demo for agricultural supply-chain traceability.
/// @dev The frontend in this project simulates the same data model in JavaScript.
contract SupplyChainTraceability {
    enum Role {
        None,
        Farm,
        Inspector,
        Warehouse,
        Transporter,
        Retailer,
        Regulator
    }

    enum BatchStatus {
        Created,
        Inspected,
        Stored,
        InTransit,
        Delivered,
        Warning,
        Recalled
    }

    enum EventType {
        FarmCreated,
        InspectionPassed,
        InspectionFailed,
        Stored,
        TemperatureWarning,
        ShipmentStarted,
        ShipmentReceived,
        RetailReady,
        Recalled
    }

    struct Participant {
        string name;
        Role role;
        bool active;
    }

    struct Batch {
        string batchId;
        string productName;
        string variety;
        string origin;
        uint256 createdAt;
        BatchStatus status;
        address creator;
        bool exists;
    }

    struct TraceEvent {
        EventType eventType;
        address actor;
        Role actorRole;
        string location;
        bytes32 documentHash;
        string note;
        int256 temperatureCenti;
        uint256 createdAt;
    }

    address public owner;

    mapping(address => Participant) public participants;
    mapping(string => Batch) private batches;
    mapping(string => TraceEvent[]) private batchEvents;

    event ParticipantRegistered(address indexed account, string name, Role role);
    event BatchCreated(string indexed batchId, string productName, string origin, address indexed creator);
    event TraceEventAdded(
        string indexed batchId,
        EventType eventType,
        address indexed actor,
        bytes32 documentHash,
        BatchStatus nextStatus
    );

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner");
        _;
    }

    modifier onlyActiveParticipant() {
        require(participants[msg.sender].active, "Participant is not active");
        _;
    }

    modifier batchExists(string calldata batchId) {
        require(batches[batchId].exists, "Batch does not exist");
        _;
    }

    constructor() {
        owner = msg.sender;
        participants[msg.sender] = Participant("System administrator", Role.Regulator, true);
    }

    function registerParticipant(address account, string calldata name, Role role) external onlyOwner {
        require(account != address(0), "Invalid account");
        require(role != Role.None, "Invalid role");

        participants[account] = Participant(name, role, true);
        emit ParticipantRegistered(account, name, role);
    }

    function deactivateParticipant(address account) external onlyOwner {
        participants[account].active = false;
    }

    function createBatch(
        string calldata batchId,
        string calldata productName,
        string calldata variety,
        string calldata origin,
        string calldata location,
        bytes32 documentHash,
        string calldata note
    ) external onlyActiveParticipant {
        require(participants[msg.sender].role == Role.Farm, "Only farm can create batch");
        require(bytes(batchId).length > 0, "Batch id is required");
        require(!batches[batchId].exists, "Batch already exists");

        batches[batchId] = Batch({
            batchId: batchId,
            productName: productName,
            variety: variety,
            origin: origin,
            createdAt: block.timestamp,
            status: BatchStatus.Created,
            creator: msg.sender,
            exists: true
        });

        batchEvents[batchId].push(
            TraceEvent({
                eventType: EventType.FarmCreated,
                actor: msg.sender,
                actorRole: Role.Farm,
                location: location,
                documentHash: documentHash,
                note: note,
                temperatureCenti: 0,
                createdAt: block.timestamp
            })
        );

        emit BatchCreated(batchId, productName, origin, msg.sender);
        emit TraceEventAdded(batchId, EventType.FarmCreated, msg.sender, documentHash, BatchStatus.Created);
    }

    function addTraceEvent(
        string calldata batchId,
        EventType eventType,
        string calldata location,
        bytes32 documentHash,
        string calldata note,
        int256 temperatureCenti
    ) external onlyActiveParticipant batchExists(batchId) {
        Role role = participants[msg.sender].role;
        require(_isAllowed(role, eventType), "Role is not allowed for this event");
        require(batches[batchId].status != BatchStatus.Recalled, "Batch already recalled");

        BatchStatus nextStatus = _nextStatus(batches[batchId].status, eventType);
        batches[batchId].status = nextStatus;

        batchEvents[batchId].push(
            TraceEvent({
                eventType: eventType,
                actor: msg.sender,
                actorRole: role,
                location: location,
                documentHash: documentHash,
                note: note,
                temperatureCenti: temperatureCenti,
                createdAt: block.timestamp
            })
        );

        emit TraceEventAdded(batchId, eventType, msg.sender, documentHash, nextStatus);
    }

    function getBatch(string calldata batchId) external view batchExists(batchId) returns (Batch memory) {
        return batches[batchId];
    }

    function getEventCount(string calldata batchId) external view batchExists(batchId) returns (uint256) {
        return batchEvents[batchId].length;
    }

    function getTraceEvent(
        string calldata batchId,
        uint256 index
    ) external view batchExists(batchId) returns (TraceEvent memory) {
        require(index < batchEvents[batchId].length, "Event index out of range");
        return batchEvents[batchId][index];
    }

    function verifyDocumentHash(
        string calldata batchId,
        uint256 eventIndex,
        bytes32 expectedHash
    ) external view batchExists(batchId) returns (bool) {
        require(eventIndex < batchEvents[batchId].length, "Event index out of range");
        return batchEvents[batchId][eventIndex].documentHash == expectedHash;
    }

    function _isAllowed(Role role, EventType eventType) private pure returns (bool) {
        if (eventType == EventType.InspectionPassed || eventType == EventType.InspectionFailed) {
            return role == Role.Inspector;
        }

        if (eventType == EventType.Stored || eventType == EventType.TemperatureWarning) {
            return role == Role.Warehouse;
        }

        if (eventType == EventType.ShipmentStarted || eventType == EventType.ShipmentReceived) {
            return role == Role.Transporter;
        }

        if (eventType == EventType.RetailReady) {
            return role == Role.Retailer;
        }

        if (eventType == EventType.Recalled) {
            return role == Role.Regulator;
        }

        return false;
    }

    function _nextStatus(BatchStatus currentStatus, EventType eventType) private pure returns (BatchStatus) {
        if (eventType == EventType.InspectionPassed) {
            return BatchStatus.Inspected;
        }

        if (eventType == EventType.Stored) {
            return BatchStatus.Stored;
        }

        if (eventType == EventType.ShipmentStarted) {
            return BatchStatus.InTransit;
        }

        if (eventType == EventType.ShipmentReceived || eventType == EventType.RetailReady) {
            return BatchStatus.Delivered;
        }

        if (eventType == EventType.TemperatureWarning || eventType == EventType.InspectionFailed) {
            return BatchStatus.Warning;
        }

        if (eventType == EventType.Recalled) {
            return BatchStatus.Recalled;
        }

        return currentStatus;
    }
}
