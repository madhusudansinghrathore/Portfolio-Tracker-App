import React from 'react';
import { View, Dimensions } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import { chartData } from '../utils/portfolioData';

const PortfolioChart = () => {
    const screenWidth = Dimensions.get('window').width;

    if (!chartData || chartData.length === 0) return <View style={{ height: 300 }} />;

    // Calculate spacing to fit screen
    // Note: gifted-charts spacing logic can be tricky for exact fit
    // If data is large, maybe hardcode spacing or allow scroll?
    // Let's try to fit it.
    const spacing = chartData.length > 1 ? screenWidth / (chartData.length) : 10;

    // NativeWind doesn't always play nice with library specific styles if they need objects, so mostly using props.
    return (
        <View style={{ width: screenWidth, height: 300, overflow: 'hidden' }}>
            <LineChart
                areaChart
                data={chartData}
                height={300}
                width={screenWidth}
                hideDataPoints
                spacing={spacing}
                color="#10B981"
                thickness={2}
                startFillColor="#10B981"
                endFillColor="#ffffff"
                startOpacity={0.3}
                endOpacity={0}
                initialSpacing={0}
                // hideRules
                hideYAxisText
                hideAxesAndRules
                curved
                isAnimated
            />
        </View>
    );
};

export default PortfolioChart;
