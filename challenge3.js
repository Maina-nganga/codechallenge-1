const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function calculatePAYE(taxable) {
  const relief = 2400;
  let tax = 0;

  const bands = [
    { cap: 24000, rate: 0.10 },
    { cap: 8333, rate: 0.25 },
    { cap: 467667, rate: 0.30 },
    { cap: 300000, rate: 0.325 },
    { cap: Infinity, rate: 0.35 }
  ];

  let remaining = taxable;
  for (let band of bands) {
    if (remaining <= 0) break;
    const taxableInBand = Math.min(remaining, band.cap);
    tax += taxableInBand * band.rate;
    remaining -= taxableInBand;
  }

  return Math.max(0, tax - relief);
}

function calculateNetSalary(basicSalary, benefits) {
  const gross = basicSalary + benefits;
  const paye = calculatePAYE(gross);
  const shif = gross * 0.0275; // SHIF (2.75%)

  // NSSF deduction (employee 6%)
  let nssf = 0;
  if (gross <= 8000) {
    nssf = gross * 0.06;
  } else if (gross <= 72000) {
    nssf = 8000 * 0.06 + (gross - 8000) * 0.06;
  } else {
    nssf = 8000 * 0.06 + (72000 - 8000) * 0.06;
  }

  const net = gross - (paye + shif + nssf);

  return {
    grossSalary: gross,
    paye,
    shif,
    nssf,
    netSalary: net
  };
}

// Ask user for inputs
rl.question("Enter basic salary: ", function (basicInput) {
  rl.question("Enter benefits: ", function (benefitsInput) {
    let basicSalary = parseFloat(basicInput);
    let benefits = parseFloat(benefitsInput);

    if (isNaN(basicSalary) || isNaN(benefits) || basicSalary < 0 || benefits < 0) {
      console.log("Invalid input. Please enter positive numbers.");
    } else {
      const result = calculateNetSalary(basicSalary, benefits);

      console.log("Gross Salary:", result.grossSalary.toFixed(2));
      console.log("PAYE (Tax):", result.paye.toFixed(2));
      console.log("SHIF (2.75%):", result.shif.toFixed(2));
      console.log("NSSF:", result.nssf.toFixed(2));
      console.log("Net Salary:", result.netSalary.toFixed(2));
    }

    rl.close();
  });
});
