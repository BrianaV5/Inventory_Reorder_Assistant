//Create and Intialize Variables
let itemName = "HDMI Cable";
let unitCost = 4.25;
let currentStock = 135;
let reorderLevel = 60;
let targetStock = 200;
let weeklyDemand = 35;
let supplierLeadTimeWeeks = 2;

//Calculate Inventory Metrics
let weeksOfCover = weeklyDemand > 0 ? currentStock / weeklyDemand : Infinity;
//how many weeks current stock will last
let stockDeficit = Math.max(0, targetStock - currentStock);

let reorderQuantity = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks)?

Math.ceil(stockDeficit) : 0;

let estimatedReorderCost = reorderQuantity * unitCost;

let reorderNow = currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks;

// print to console 
console.log(`Item name: ${itemName}`);
console.log(`Weeks of cover: ${weeksOfCover.toFixed(2)}`);
console.log(`Reorder now? ${reorderNow}`);
console.log(`Recommended reorder quantity: ${reorderQuantity}`);
console.log(`Estimated reorder cost: $${estimatedReorderCost.toFixed(2)}`);