import { useState } from 'react'
import './App.css'
import type { IChartTooltipProps } from "igniteui-react-core";
import { IgrNumberAbbreviatorModule, IgrDataChartCoreModule, IgrDataChartScatterModule, IgrDataChartScatterCoreModule, IgrDataChartInteractivityModule, IgrDataChartAnnotationModule } from "igniteui-react-charts";
import { IgrDataChart, IgrNumericXAxis, IgrNumericYAxis, IgrBubbleSeries, IgrSizeScale } from "igniteui-react-charts";

const mods: any[] = [
  IgrNumberAbbreviatorModule,
  IgrDataChartCoreModule,
  IgrDataChartScatterModule,
  IgrDataChartScatterCoreModule,
  IgrDataChartInteractivityModule,
  IgrDataChartAnnotationModule
];
mods.forEach((m) => m.register());

interface BubblePoint {
  country: string;
  gdpPerCapita: number;
  lifeExpectancy: number;
  population: number;
}

const bubbleData: BubblePoint[] = [
  { country: 'アメリカ', gdpPerCapita: 63593, lifeExpectancy: 78.9, population: 331 },
  { country: '中国', gdpPerCapita: 12556, lifeExpectancy: 77.5, population: 1412 },
  { country: '日本', gdpPerCapita: 40247, lifeExpectancy: 84.6, population: 125 },
  { country: 'ドイツ', gdpPerCapita: 51203, lifeExpectancy: 81.3, population: 84 },
  { country: 'インド', gdpPerCapita: 2277, lifeExpectancy: 69.7, population: 1380 },
  { country: 'ブラジル', gdpPerCapita: 8918, lifeExpectancy: 75.9, population: 213 },
  { country: 'イギリス', gdpPerCapita: 46510, lifeExpectancy: 81.2, population: 67 },
  { country: 'フランス', gdpPerCapita: 42877, lifeExpectancy: 82.7, population: 65 },
];

function App() {
  const [radiusScale, setRadiusScale] = useState<IgrSizeScale | null>(null);

  const createBubbleTooltipTemplate = (props: IChartTooltipProps) => {
    if (!props.dataContext) return null;
    const dataItem = props.dataContext.item as BubblePoint;
    if (!dataItem) return null;

    return (
      <div className="ui-chart-default-tooltip-content" style={{ whiteSpace: 'nowrap' }}>
        <div style={{ fontWeight: 'bold', color: props.dataContext.series.actualBrush }}>{dataItem.country}</div>
        <div>一人当たりGDP: {dataItem.gdpPerCapita.toLocaleString()} (ドル)</div>
        <div>平均寿命: {dataItem.lifeExpectancy} (年)</div>
        <div>人口: {dataItem.population} (百万人)</div>
      </div>
    );    
  }

  return (
    <>
      <IgrSizeScale ref={setRadiusScale} minimumValue={10} maximumValue={100} />

      <div className="chart-container">
        <IgrDataChart>
          <IgrNumericXAxis
            name="xAxis"
            title="一人当たりGDP（ドル）">
          </IgrNumericXAxis>
          <IgrNumericYAxis
            name="yAxis"
            title="平均寿命（年）"
            minimumValue={60}
            maximumValue={90}>
          </IgrNumericYAxis>
          <IgrBubbleSeries
            name="bubbleSeries1"
            dataSource={bubbleData}
            xMemberPath="gdpPerCapita"
            yMemberPath="lifeExpectancy"
            radiusMemberPath="population"
            radiusScale={radiusScale ?? undefined}
            labelMemberPath="country"
            xAxisName="xAxis"
            yAxisName="yAxis"
            showDefaultTooltip={true}
            tooltipTemplate={createBubbleTooltipTemplate}>
          </IgrBubbleSeries>
        </IgrDataChart>
      </div>
    </>
  )
}

export default App
