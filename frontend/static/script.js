document.addEventListener("DOMContentLoaded", () => {
    const apiUrl = "/api";
    let countryChart, deviceChart, sourceChart;

    const chartColors = {
        primary: '#36a2eb',
        secondary: '#ff6384',
        success: '#4bc0c0',
        warning: '#ffce56',
        danger: '#9966ff',
        info: '#ff9f40'
    };

    // Show a loading overlay
    function showLoading() {
        const loadingOverlay = document.createElement('div');
        loadingOverlay.id = 'loading-overlay';
        loadingOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(255, 255, 255, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            font-size: 1.5em;
            color: #333;
        `;
        loadingOverlay.innerHTML = 'Loading data... <i class="fas fa-spinner fa-spin"></i>';
        document.body.appendChild(loadingOverlay);
    }

    // Hide the loading overlay
    function hideLoading() {
        const loadingOverlay = document.getElementById('loading-overlay');
        if (loadingOverlay) {
            loadingOverlay.remove();
        }
    }

    // Fetch and display analytics data
    async function fetchAnalytics() {
        showLoading();
        try {
            const [visitorsResponse, pageViewsResponse, goalsResponse] = await Promise.all([
                fetch(`${apiUrl}/analytics/visitors/`),
                fetch(`${apiUrl}/analytics/page-views/`),
                fetch(`${apiUrl}/analytics/goals/`)
            ]);

            if (!visitorsResponse.ok || !pageViewsResponse.ok || !goalsResponse.ok) {
                throw new Error('Failed to fetch analytics data');
            }

            const visitors = await visitorsResponse.json();
            const pageViews = await pageViewsResponse.json();
            const goals = await goalsResponse.json();

            document.getElementById("total-visitors").textContent = visitors.length;
            document.getElementById("total-page-views").textContent = pageViews.length;
            document.getElementById("total-goals").textContent = goals.length;

            // Update tables
            updateVisitorsTable(visitors);
            updatePageViewsTable(pageViews);
            updateGoalsTable(goals);

            // Update charts
            updateCountryChart(visitors);
            updateDeviceChart(visitors);
            updateSourceChart(visitors);

        } catch (error) {
            console.error("Error fetching analytics data:", error);
            alert("Failed to load analytics data. Please check the console for more details.");
        } finally {
            hideLoading();
        }
    }

    // Update tables
    function updateVisitorsTable(visitors) {
        const tableBody = document.querySelector("#visitors-table tbody");
        tableBody.innerHTML = "";
        visitors.slice(0, 5).forEach(visitor => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${visitor.ip_address}</td>
                <td>${visitor.country || 'N/A'}</td>
                <td>${visitor.device || 'N/A'}</td>
                <td>${visitor.source || 'N/A'}</td>
                <td>${new Date(visitor.timestamp).toLocaleString()}</td>
            `;
            tableBody.appendChild(row);
        });
    }

    function updatePageViewsTable(pageViews) {
        const tableBody = document.querySelector("#page-views-table tbody");
        tableBody.innerHTML = "";
        pageViews.slice(0, 5).forEach(pageView => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${pageView.url}</td>
                <td>${pageView.duration_seconds}</td>
                <td>${new Date(pageView.timestamp).toLocaleString()}</td>
            `;
            tableBody.appendChild(row);
        });
    }

    function updateGoalsTable(goals) {
        const tableBody = document.querySelector("#goals-table tbody");
        tableBody.innerHTML = "";
        goals.slice(0, 5).forEach(goal => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${goal.name}</td>
                <td>${new Date(goal.timestamp).toLocaleString()}</td>
            `;
            tableBody.appendChild(row);
        });
    }

    // Update charts
    function updateCountryChart(visitors) {
        if (countryChart) {
            countryChart.destroy();
        }

        const countryCounts = visitors.reduce((acc, visitor) => {
            acc[visitor.country] = (acc[visitor.country] || 0) + 1;
            return acc;
        }, {});

        const ctx = document.getElementById("country-chart").getContext("2d");
        countryChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(countryCounts),
                datasets: [{
                    data: Object.values(countryCounts),
                    backgroundColor: Object.values(chartColors),
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    function updateDeviceChart(visitors) {
        if (deviceChart) {
            deviceChart.destroy();
        }

        const deviceCounts = visitors.reduce((acc, visitor) => {
            acc[visitor.device] = (acc[visitor.device] || 0) + 1;
            return acc;
        }, {});

        const ctx = document.getElementById("device-chart").getContext("2d");
        deviceChart = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: Object.keys(deviceCounts),
                datasets: [{
                    data: Object.values(deviceCounts),
                    backgroundColor: [chartColors.primary, chartColors.secondary, chartColors.success, chartColors.warning],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    function updateSourceChart(visitors) {
        if (sourceChart) {
            sourceChart.destroy();
        }

        const sourceCounts = visitors.reduce((acc, visitor) => {
            acc[visitor.source] = (acc[visitor.source] || 0) + 1;
            return acc;
        }, {});

        const ctx = document.getElementById("source-chart").getContext("2d");
        sourceChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: Object.keys(sourceCounts),
                datasets: [{
                    label: 'Visitors by Source',
                    data: Object.values(sourceCounts),
                    backgroundColor: chartColors.primary,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: '#e0e0e0'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Initial fetch
    fetchAnalytics();
});

