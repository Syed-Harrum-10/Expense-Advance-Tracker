var perUserData = [
    {
        amount: 150.75,
        category: {
            admin: "Super Admin",
            user: "Premium",
        },
        date: new Date("2025-09-10T10:00:00Z"),
    },
    {
        amount: 50.0,
        category: {
            admin: "Editor",
            user: "Standard",
        },
        date: new Date("2025-09-15T14:30:00Z"),
    },
    {
        amount: 0,
        category: {
            admin: "Guest",
            user: "Free",
        },
        date: new Date("2025-10-01T08:15:00Z"),
    },
    {
        amount: 250.5,
        category: {
            admin: "Admin",
            user: "Premium",
        },
        date: new Date("2025-10-10T18:45:00Z"),
    },
    {
        amount: 12.99,
        category: {
            admin: "Editor",
            user: "Free",
        },
        date: new Date("2025-10-12T11:20:00Z"),
    },
];
function filterCategory() {
    var categoryTotals = perUserData.reduce(function (totals, user) {
        totals.USER[user.category.user] =
            (totals.USER[user.category.user] || 0) + user.amount;
        totals.ADMIN[user.category.admin] =
            (totals.ADMIN[user.category.admin] || 0) + user.amount;
        return totals;
    }, { USER: {}, ADMIN: {} });
    var highestAmount = perUserData.reduce(function (max, user) { return Math.max(max, user.amount); }, 0);
    var monthlyData = perUserData.reduce(function (months, user) {
        var month = user.date.toLocaleString("en-US", {
            month: "long",
            year: "numeric",
        });
        if (!months[month]) {
            months[month] = { sum: 0, count: 0 };
        }
        months[month].sum += user.amount;
        months[month].count += 1;
        return months;
    }, {});
    var monthlyAverage = Object.entries(monthlyData).map(function (_a) {
        var month = _a[0], data = _a[1];
        return ({
            month: month,
            average: data.sum / data.count,
        });
    });
    return {
        categoryTotals: categoryTotals,
        highestAmount: highestAmount,
        monthlyAverage: monthlyAverage,
    };
}
console.log(filterCategory());
