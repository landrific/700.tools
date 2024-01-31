"use client";
import { useGlobalState } from "@/app/admin/context/globalProvider";

import {
  Card,
  AreaChart,
  Title,
  Text,
  Flex,
  Grid,
  Col,
  Metric,
} from "@tremor/react";
import { Tabs, Tab } from "@nextui-org/react";
import React, { useEffect, useState } from "react";

interface DataItem {
  Date: string;
  Views: number;
  Clicks: number;
}

interface Props {
  tool: any[];
}

export default function Chart({ tool }: Props) {
  const [selected, setSelected] = useState("day1");
  const [filteredData, setFilteredData] = useState<DataItem[]>([]);

  const handleSelectionChange = (key: any) => {
    setSelected(key);
  };

  useEffect(() => {
    // Sort the tool data by createdAt in ascending order
    const sortedTool = [...tool].sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );

    // Update filteredData based on the selected tab
    const currentDate = new Date();
    let startDate: any;

    switch (selected) {
      case "day1":
        startDate = new Date(currentDate);
        startDate.setHours(0, 0, 0, 0); // Start from the beginning of today
        startDate.setDate(startDate.getDate() - 1); // Include data from yesterday
        break;
      case "days7":
        startDate = new Date(currentDate);
        startDate.setDate(currentDate.getDate() - 6); // Last 7 days until today
        break;
      case "days30":
        startDate = new Date(currentDate);
        startDate.setDate(currentDate.getDate() - 29); // Last 30 days until today
        break;
      default:
        startDate = new Date(currentDate);
        break;
    }

    // Generate a list of dates for the selected range
    const dateList: DataItem[] = [];
    for (
      let i = 0;
      i < (selected === "days30" ? 30 : selected === "day1" ? 24 * 60 : 7);
      i++
    ) {
      const currentDate = new Date(startDate);
      if (selected === "day1") {
        currentDate.setMinutes(startDate.getMinutes() + i);
      } else {
        currentDate.setDate(startDate.getDate() + i);
      }
      dateList.push({
        Date:
          selected === "day1"
            ? currentDate.toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "numeric",
              })
            : currentDate.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              }),
        Views: 0,
        Clicks: 0,
      });
    }

    const filteredData: Record<string, DataItem> = dateList.reduce(
      (acc: any, dateData: any) => {
        acc[dateData.Date] = {
          Date: dateData.Date,
          Views: 0,
          Clicks: 0,
        };
        return acc;
      },
      {}
    );

    // Fill in data from the actual tool dataset
    sortedTool
      .filter((dataSet) => new Date(dataSet.createdAt) >= startDate)
      .forEach((dataSet) => {
        const dateKey =
          selected === "day1"
            ? new Date(dataSet.createdAt).toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "numeric",
              })
            : new Date(dataSet.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              });

        if (filteredData[dateKey]) {
          filteredData[dateKey].Views += dataSet.views;
          filteredData[dateKey].Clicks += dataSet.Clicks;
        }
      });

    // Convert the dictionary to an array of values and sort it
    const aggregatedData = Object.values(filteredData).sort(
      (a, b) => new Date(a.Date).getTime() - new Date(b.Date).getTime()
    );

    setFilteredData(aggregatedData);
  }, [selected, tool]);

  const totalViews = filteredData.reduce(
    (acc, dataSet) => acc + dataSet.Views,
    0
  );
  const totalClicks = filteredData.reduce(
    (acc, dataSet) => acc + dataSet.Clicks,
    0
  );

  return (
    <>
      <div
        className="w-full md:p-3"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          marginBottom: "10px",
        }}
      >
        <Tabs
          aria-label="Options"
          selectedKey={selected}
          size="sm"
          onSelectionChange={handleSelectionChange}
        >
          <Tab key="day1" title="1 Day"></Tab>
          <Tab key="days7" title="7 Days"></Tab>
          <Tab key="days30" title="30 Days"></Tab>
        </Tabs>
      </div>

      <Grid numItems={1} numItemsSm={2} numItemsLg={3} className="gap-2">
        <Card className="max-w-sm">
          <Flex justifyContent="between" alignItems="center">
            <Text>Views</Text>
          </Flex>
          <Metric>{totalViews}</Metric>
        </Card>

        <Col>
          <Card className="max-w-sm">
            <Flex justifyContent="between" alignItems="center">
              <Text>Clicks</Text>
            </Flex>
            <Metric>{totalClicks}</Metric>
          </Card>
        </Col>
      </Grid>

      <Card className="mt-8">
        <Title>Performance</Title>
        <Text>Comparison between Views and Clicks</Text>
        <AreaChart
          className="mt-4 h-80"
          data={filteredData}
          categories={["Views", "Clicks"]}
          index="Date"
          colors={["indigo", "fuchsia"]}
          valueFormatter={(number: number) => Math.round(number).toString()} // Round to the nearest whole number
          yAxisWidth={60}
        />
      </Card>
    </>
  );
}
