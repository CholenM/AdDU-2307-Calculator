const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

const expenseTypes = [
  { label: "Purchase of goods", rate: 0.01 },
  { label: "Office and school supplies", rate: 0.01 },
  { label: "Equipment, machinery, furniture, fixtures, and other materials", rate: 0.01 },
  { label: "Books and magazines", rate: 0.01 },
  { label: "Meals and snacks", rate: 0.01 },
  { label: "Fuel and gasoline", rate: 0.01 },
  { label: "Communication bills", rate: 0.02 },
  { label: "Repairs and maintenance", rate: 0.02 },
  { label: "Catering services", rate: 0.02 },
  { label: "Printing and binding services", rate: 0.02 },
  { label: "Hotel accommodation", rate: 0.02 },
  { label: "Utility bills under AdDU account", rate: 0.02 },
  { label: "Other non-professional services", rate: 0.02 },
  { label: "Rental payments", rate: 0.05 },
  { label: "Vehicle or car rentals", rate: 0.05 },
  { label: "Honorarium and professional fees", rate: 0.1 },
  { label: "Royalties", rate: 0.1 }
];

const pesos = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

const totalInput = document.querySelector("#totalAmount");
const monthSelect = document.querySelector("#transactionMonth");
const expenseSelect = document.querySelector("#expenseType");
const rateBadge = document.querySelector("#rateBadge");
const quarterResult = document.querySelector("#quarterResult");
const monthColumnResult = document.querySelector("#monthColumnResult");
const item5Result = document.querySelector("#item5Result");
const item6Result = document.querySelector("#item6Result");
const item7Result = document.querySelector("#item7Result");
const formulaNote = document.querySelector("#formulaNote");

function createOption(value, label) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = label;
  return option;
}

function populateMonths() {
  months.forEach((month, index) => {
    monthSelect.append(createOption(String(index), month));
  });
}

function populateExpenseTypes() {
  const groups = new Map();

  expenseTypes.forEach((expense, index) => {
    const rateLabel = `${formatRate(expense.rate)} withholding tax`;
    if (!groups.has(rateLabel)) {
      const group = document.createElement("optgroup");
      group.label = rateLabel;
      groups.set(rateLabel, group);
      expenseSelect.append(group);
    }

    groups.get(rateLabel).append(createOption(String(index), expense.label));
  });
}

function formatRate(rate) {
  return `${Math.round(rate * 100)}%`;
}

function getVatStatus() {
  return document.querySelector("input[name='vatStatus']:checked").value;
}

function getQuarter(monthIndex) {
  return Math.floor(monthIndex / 3) + 1;
}

function getMonthColumn(monthIndex) {
  const position = monthIndex % 3;
  const labels = ["1st Month of the Quarter", "2nd Month of the Quarter", "3rd Month of the Quarter"];
  return labels[position];
}

function getFormulaText(vatStatus, rate) {
  if (vatStatus === "vat") {
    return `VAT formula: Item 7 = original total / 1.12 x ${formatRate(rate)}. Item 5 = original total - Item 7. Item 6 copies Item 5.`;
  }

  return `Non-VAT formula: Item 7 = original total x ${formatRate(rate)}. Item 5 = original total - Item 7. Item 6 copies Item 5.`;
}

function clearResults(message) {
  quarterResult.textContent = "-";
  monthColumnResult.textContent = "-";
  item5Result.textContent = "-";
  item6Result.textContent = "-";
  item7Result.textContent = "-";
  formulaNote.textContent = message;
}

function calculate() {
  const total = Number(totalInput.value);
  const monthIndex = Number(monthSelect.value);
  const selectedExpense = expenseTypes[Number(expenseSelect.value)];
  const vatStatus = getVatStatus();
  const rate = selectedExpense.rate;

  rateBadge.textContent = formatRate(rate);

  if (!Number.isFinite(total) || total <= 0) {
    clearResults("Enter a valid total amount to calculate the report values.");
    return;
  }

  const item7 = vatStatus === "vat" ? (total / 1.12) * rate : total * rate;
  const item5 = total - item7;
  const quarter = getQuarter(monthIndex);

  quarterResult.textContent = `Q${quarter}`;
  monthColumnResult.textContent = getMonthColumn(monthIndex);
  item5Result.textContent = pesos.format(item5);
  item6Result.textContent = pesos.format(item5);
  item7Result.textContent = pesos.format(item7);
  formulaNote.textContent = getFormulaText(vatStatus, rate);
}

populateMonths();
populateExpenseTypes();
calculate();

document.querySelector("#calculatorForm").addEventListener("input", calculate);
document.querySelector("#calculatorForm").addEventListener("change", calculate);
