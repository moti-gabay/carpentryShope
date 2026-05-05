import Chart from 'react-apexcharts';

const BarChart = ({ orders, chartData }) => {
  let monthlyRevenuesSum = new Array(12).fill(0)
console.log(orders);
  orders?.forEach(order => {
    const month = new Date(order.createdAt).getMonth();
    chartData == "revenues" && (monthlyRevenuesSum[month] += order.price)
    chartData == "orders" && (monthlyRevenuesSum[month] += 1)
  })
  chartData == "revenues" && (monthlyRevenuesSum = monthlyRevenuesSum.map(monthSum => Math.floor(monthSum)))

  const options = {
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '50%',
        endingShape: 'rounded'
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      show: true,
      width: 2,
      colors: ['transparent']
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec' ]
    },
    yaxis: {
      title: {
        text: 'Sales '
      }
    },
    fill: {
      opacity: 1
    },
    tooltip: {
      y: {
        formatter: function (val) {
          return chartData == "revenues"  ? "$ " + val : val;
        }
      }
    }
  };

  const series = [
    {
      name: 'Sales',
      data: monthlyRevenuesSum,
    }
  ];

  return (
    <div className="bar-chart w-[80%] mx-auto">
      <Chart options={options} series={series} type="bar" height={350} />
    </div>
  );
};

export default BarChart;
