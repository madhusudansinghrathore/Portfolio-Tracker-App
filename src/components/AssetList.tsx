import React from 'react';
import { View, Text } from 'react-native';
import { assetList } from '../utils/portfolioData';
import { formatCurrency } from '../utils/formatUtils';

const AssetList = () => {
    return (
        <View className="bg-card mt-6 flex-col">
            {assetList.map((asset, index) => (
                <View
                    key={asset.symbol}
                    className={`flex-row justify-between items-center py-4 px-6 border-b border-gray-100 ${index === assetList.length - 1 ? 'border-b-0' : ''}`}
                >
                    <View className="flex-col">
                        <Text className="text-sm font-medium text-gray-700 uppercase mb-1">{asset.symbol}</Text>
                        <Text className="text-[11px] text-gray-400 font-semibold uppercase">Stock</Text>
                    </View>
                    <View className="items-end">
                        <Text className="text-sm font-medium text-textPrimary mb-1">{formatCurrency(asset.currentPrice)}</Text>
                        <Text className={`text-xs ${asset.isPositive ? 'text-accent' : 'text-danger'}`}>
                            {asset.isPositive ? '+' : ''}{asset.change.toFixed(2)} ({asset.changePercent.toFixed(2)}%)
                        </Text>
                    </View>
                </View>
            ))}
        </View>
    );
};

export default AssetList;
