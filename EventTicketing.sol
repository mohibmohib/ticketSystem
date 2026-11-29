// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract EventTicketing {
    address public organizer;
    string public eventName;
    uint256 public eventDate;
    uint256 public ticketPrice;
    uint256 public maxResalePrice;
    uint256 public maxTickets;
    uint256 public maxPerWallet;
    uint256 public organizerRoyaltyPercent;
    uint256 public ticketsSold;

    bool private locked;

    struct Ticket {
        uint256 id;
        address owner;
        bool isUsed;
        bool isForSale;
        uint256 resalePrice;
    }

    mapping(uint256 => Ticket) public tickets;
    mapping(address => uint256) public ticketsBoughtByWallet;

    event TicketPurchased(uint256 indexed ticketId, address indexed buyer, uint256 price);
    event TicketListedForResale(uint256 indexed ticketId, address indexed seller, uint256 resalePrice);
    event TicketResold(uint256 indexed ticketId, address indexed from, address indexed to, uint256 price);
    event TicketVerifiedAndUsed(uint256 indexed ticketId, address indexed attendee);

    modifier onlyOrganizer() {
        require(msg.sender == organizer, "Only event organizer can perform this action");
        _;
    }

    modifier nonReentrant() {
        require(!locked, "Reentrancy blocked");
        locked = true;
        _;
        locked = false;
    }

    // One-click deploy constructor with ready-to-test defaults
    constructor() {
        organizer = msg.sender;
        eventName = "CyberSec Summit 2026";
        eventDate = block.timestamp + 30 days;
        ticketPrice = 0.1 ether;        // 100000000000000000 Wei
        maxResalePrice = 0.12 ether;    // 120000000000000000 Wei (20% max markup)
        maxTickets = 50;
        maxPerWallet = 2;               // Anti-bot wallet limit
        organizerRoyaltyPercent = 10;   // 10% royalty on secondary sales
    }

    // Optional: Customize event parameters before any ticket is sold
    function configureEvent(
        string memory _eventName,
        uint256 _daysFromNow,
        uint256 _ticketPriceWei,
        uint256 _maxResalePriceWei,
        uint256 _maxTickets,
        uint256 _maxPerWallet,
        uint256 _royaltyPercent
    ) external onlyOrganizer {
        require(ticketsSold == 0, "Cannot reconfigure after sales start");
        require(_maxResalePriceWei >= _ticketPriceWei, "Max resale must be >= ticket price");
        require(_royaltyPercent <= 50, "Royalty cannot exceed 50%");

        eventName = _eventName;
        eventDate = block.timestamp + (_daysFromNow * 1 days);
        ticketPrice = _ticketPriceWei;
        maxResalePrice = _maxResalePriceWei;
        maxTickets = _maxTickets;
        maxPerWallet = _maxPerWallet;
        organizerRoyaltyPercent = _royaltyPercent;
    }

    // 1. Primary Market Purchase (Anti-bot wallet limit)
    function buyTicket() external payable {
        require(block.timestamp < eventDate, "Event has already started");
        require(ticketsSold < maxTickets, "All tickets sold out");
        require(msg.value == ticketPrice, "Incorrect ETH amount sent");
        require(ticketsBoughtByWallet[msg.sender] < maxPerWallet, "Wallet ticket limit reached");

        ticketsSold++;
        uint256 newTicketId = ticketsSold;

        tickets[newTicketId] = Ticket({
            id: newTicketId,
            owner: msg.sender,
            isUsed: false,
            isForSale: false,
            resalePrice: 0
        });

        ticketsBoughtByWallet[msg.sender]++;
        emit TicketPurchased(newTicketId, msg.sender, msg.value);
    }

    // 2. List Owned Ticket for Resale (Enforces Anti-Scalping Cap)
    function listForResale(uint256 _ticketId, uint256 _resalePriceWei) external {
        Ticket storage ticket = tickets[_ticketId];
        require(ticket.owner == msg.sender, "You do not own this ticket");
        require(!ticket.isUsed, "Used tickets cannot be resold");
        require(_resalePriceWei > 0, "Price must be greater than zero");
        require(_resalePriceWei <= maxResalePrice, "Exceeds organizer anti-scalping price cap");

        ticket.isForSale = true;
        ticket.resalePrice = _resalePriceWei;

        emit TicketListedForResale(_ticketId, msg.sender, _resalePriceWei);
    }

    // 3. Buy Secondary Resale Ticket (Automatic Organizer Royalty Split)
    function buyResaleTicket(uint256 _ticketId) external payable nonReentrant {
        Ticket storage ticket = tickets[_ticketId];
        require(ticket.isForSale, "Ticket is not listed for resale");
        require(!ticket.isUsed, "Ticket already used");
        require(msg.value == ticket.resalePrice, "Incorrect resale ETH amount");
        require(msg.sender != ticket.owner, "Cannot buy your own ticket");

        address previousOwner = ticket.owner;
        uint256 royaltyAmount = (msg.value * organizerRoyaltyPercent) / 100;
        uint256 sellerProceeds = msg.value - royaltyAmount;

        ticket.owner = msg.sender;
        ticket.isForSale = false;
        ticket.resalePrice = 0;

        (bool royaltySent, ) = payable(organizer).call{value: royaltyAmount}("");
        require(royaltySent, "Organizer royalty transfer failed");

        (bool sellerSent, ) = payable(previousOwner).call{value: sellerProceeds}("");
        require(sellerSent, "Seller payout failed");

        emit TicketResold(_ticketId, previousOwner, msg.sender, msg.value);
    }

    // 4. Venue Gate Check-In (Prevents Counterfeit Replay)
    function verifyAndUseTicket(uint256 _ticketId) external onlyOrganizer {
        Ticket storage ticket = tickets[_ticketId];
        require(ticket.owner != address(0), "Invalid ticket ID");
        require(!ticket.isUsed, "Ticket has already been scanned/used");

        ticket.isUsed = true;
        ticket.isForSale = false;

        emit TicketVerifiedAndUsed(_ticketId, ticket.owner);
    }

    // 5. Organizer Withdraws Primary Ticket Revenue
    function withdrawPrimarySales() external onlyOrganizer nonReentrant {
        uint256 balance = address(this).balance;
        require(balance > 0, "No funds available to withdraw");

        (bool success, ) = payable(organizer).call{value: balance}("");
        require(success, "Withdrawal transfer failed");
    }
}