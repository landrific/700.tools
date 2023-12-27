'use client';

import { Card, BarChart, Title, Text } from '@tremor/react';

interface Props {
  tool: any;
}

export default function Example({ tool }: Props) {
  const data = [
    {
      Month: new Date().toLocaleString('en-US', { month: 'long' }),
      Clicks: tool.Clicks,
      Views: tool.views,
    }
  ];

  return (
    <Card className="mt-8">
      <Title>Performance</Title>
      <Text>Comparison between Clicks and Views</Text>
      <BarChart
        className="mt-4 h-80"
        data={data}
        categories={['Clicks', 'Views']}
        index="Month"
        colors={['#5a67d8', '#ff7e67']}
        yAxisWidth={60}
      />
    </Card>
  );
}
