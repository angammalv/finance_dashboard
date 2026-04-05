// Chart
const ctx = document.getElementById('myChart').getContext('2d');

new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Income', 'Expense'],
        datasets: [{
            label: 'Amount',
            data: [8000, 3000],
            backgroundColor: ['#4facfe', '#ff6b6b']
        }]
    },
    options: {
    responsive: true,
    maintainAspectRatio: false,  // 🔥 THIS FIXES SIZE

    plugins: {
        title: {
            display: true,
            text: 'Income vs Expense',
            font: {
                size: 20
            }
        },
        legend: {
            labels: {
                font: {
                    size: 14
                }
            }
        }
    },

    scales: {
        x: {
            ticks: {
                font: {
                    size: 14
                }
            }
        },
        y: {
            beginAtZero: true,
            ticks: {
                font: {
                    size: 14
                }
            }
        }
    }
}
});

// Add Transaction (simple alert)
function addTransaction() {
    alert("Feature coming soon! 🚀");
}

// Search Function
function searchTable() {
    let input = document.getElementById("searchBox").value.toLowerCase();
    let rows = document.querySelectorAll("#transactionTable tbody tr");

    rows.forEach(row => {
        let text = row.innerText.toLowerCase();
        row.style.display = text.includes(input) ? "" : "none";
    });
}