import React from 'react'
import { Line , Pie} from '@ant-design/charts';

function ChartComponent({sortedTransactions}) {
    const data = sortedTransactions.map((item)=>{
      return { data: item.date, amount: item.amount };
    });

    const spendingData = sortedTransactions.filter((transaction)=>{
      if(transaction.type == "expense"){
        return { tag: transaction.tag, amount: transaction.amount };
      }
    });

    let finalSpendings = spendingData.reduce((acc, obj)=>{
      let key = obj.tag;
      if(!acc[key]) {
        acc[key] = { tsg: obj.tag, amount: obj.amount };

      }else{
        acc[key].amount += obj.amount;
      }
      return acc;
    }, {});

    let newSpendings = [
      { tag: "food", amount: 0},
      { tag: "education", amount: 0},
      { tag: "office", amount: 0},
    ];
    spendingData.forEach((item)=>{
      if(item.tag == "food") {
        newSpendings[0].amount += item.amount;
      }else if(item.tag == "education"){
        newSpendings[1].amount += item.amount;
      }else {
        newSpendings[2].amount += item.amount;
      }
    });

  const config = {
    data: data,
    width: 500,
    autoFit: true,
    xField: 'data',
    yField: 'amount',
  };
  const spendingConfig = {
    data: newSpendings,
    width: 500,
    angleField: "amount",
    colorField: "tag",
  };

  let chart;
  let PieChart;
  return (
    <div className="charts-wrapper">
      <div>
        <h2 style={{ marginTop: 0 }}> Finance Analytics</h2>
        <Line 
          {...config} 
        onRead={(chartInstance) => (chart= chartInstance)}/>
      </div>
      <div>
        <h2>Total Spendings</h2>
        <Pie {...spendingConfig}
          onReady={(chartInstance) => (PieChart = chartInstance)}/>
      </div>
    </div>
  );
}

export default ChartComponent;