document.addEventListener('DOMContentLoaded', function() {
    // Sidebar toggle
    const sidebar = document.querySelector('.sidebar');
    const mobileToggle = document.querySelector('#sidebar-toggle');
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }

    // Initialize Charts
    initRevenueChart();
    initCategoryChart();
    initOrdersChart();

    // Auto-refresh stats every 60 seconds
    setInterval(refreshStats, 60000);
});

function initRevenueChart() {
    const dataElement = document.getElementById('revenue-data');
    if (!dataElement) return;
    
    const rawData = JSON.parse(dataElement.textContent);
    const labelsElement = document.getElementById('revenue-labels');
    const labels = JSON.parse(labelsElement.textContent);

    const options = {
        series: [{
            name: 'Revenue',
            data: rawData
        }],
        chart: {
            type: 'area', // area/line
            height: 350,
            toolbar: { show: false },
            zoom: { enabled: false }
        },
        colors: ['#2D6A2D'],
        dataLabels: { enabled: false },
        stroke: { curve: 'smooth', width: 3 },
        xaxis: {
            categories: labels,
        },
        yaxis: {
            labels: {
                formatter: function (value) {
                    return "KES " + value.toLocaleString();
                }
            }
        },
        fill: {
            type: 'gradient',
            gradient: {
                shadeIntensity: 1,
                opacityFrom: 0.7,
                opacityTo: 0.2,
                stops: [0, 90, 100]
            }
        },
        tooltip: {
            y: {
                formatter: function (val) {
                    return "KES " + val.toLocaleString();
                }
            }
        }
    };

    const chart = new ApexCharts(document.querySelector("#revenue-chart"), options);
    chart.render();
}

function initCategoryChart() {
    const dataElement = document.getElementById('category-data');
    const labelsElement = document.getElementById('category-labels');
    if (!dataElement || !labelsElement) return;

    const data = JSON.parse(dataElement.textContent);
    const labels = JSON.parse(labelsElement.textContent);

    const options = {
        series: data,
        chart: {
            type: 'donut',
            height: 350
        },
        labels: labels,
        colors: ['#2D6A2D', '#1a3d1a', '#4CAF50', '#8BC34A', '#CDDC39', '#FFEB3B'],
        legend: {
            position: 'bottom'
        },
        dataLabels: {
            enabled: false
        },
        plotOptions: {
            pie: {
                donut: {
                    labels: {
                        show: true,
                        total: {
                            show: true,
                            label: 'Total Sold'
                        }
                    }
                }
            }
        }
    };

    const chart = new ApexCharts(document.querySelector("#category-chart"), options);
    chart.render();
}

function initOrdersChart() {
    const dataElement = document.getElementById('orders-data');
    const labelsElement = document.getElementById('orders-labels');
    if (!dataElement || !labelsElement) return;

    const data = JSON.parse(dataElement.textContent);
    const labels = JSON.parse(labelsElement.textContent);

    const options = {
        series: [{
            name: 'Orders',
            data: data
        }],
        chart: {
            type: 'bar',
            height: 350,
            toolbar: { show: false }
        },
        plotOptions: {
            bar: {
                borderRadius: 4,
                horizontal: false,
            }
        },
        colors: ['#2D6A2D'],
        dataLabels: { enabled: false },
        xaxis: {
            categories: labels,
        }
    };

    const chart = new ApexCharts(document.querySelector("#orders-chart"), options);
    chart.render();
}

function refreshStats() {
    fetch('/dashboard/?format=json')
        .then(response => response.json())
        .then(data => {
            // Update stat card values
            updateElementText('total-revenue-val', "KES " + data.total_revenue.toLocaleString());
            updateElementText('total-orders-val', data.total_orders);
            updateElementText('total-customers-val', data.total_customers);
            updateElementText('total-products-val', data.total_products);
            
            updateElementText('orders-today-val', data.orders_today);
            updateElementText('revenue-today-val', "KES " + data.revenue_today.toLocaleString());
            updateElementText('pending-orders-val', data.pending_orders);
            updateElementText('low-stock-val', data.low_stock_products);
        })
        .catch(err => console.error('Error refreshing stats:', err));
}

function updateElementText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}
