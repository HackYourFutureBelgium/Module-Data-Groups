const totalTill = require("./till.js");

// basic func
test("calculates total amount in pounds", () => {
    const till = {
        "1p": 10,
        "5p": 6,
        "50p": 4,
        "20p": 10,
    };

    expect (totalTill(till)).toBe("£4.40");
});

// edge case: empty till
test("handles empty till", () => {
    expect(totalTill({})).toBe("£0.00");
});

// single coin type
test("handles single coin type", () => {
    const till = {
        "1p": 100,
    };

    expect(totalTill(till)).toBe("£1.00");
});

// large amounts
test("handle large amounts", () => {
    const till = {
        "1p": 50,
        "2p": 50,
        "5p": 20,
        "10p": 10,
        "20p": 5,
        "50p": 2,
        "100p": 1, // £1 coin
        "200p": 1, // £2 coin
     };

    // 50 + 100 + 100 + 100 + 100 + 100 + 100 + 200 = 850p = £8.50
     expect(totalTill(till)).toBe("£8.50");  
});

// zero quantities
test("handles zero quantites", () => {
    const till = {
        "1p": 0,
        "5p": 0,
    };

    expect(totalTill(till)).toBe("£0.00");
});