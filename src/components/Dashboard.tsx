import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { ArrowLeft, MoreVertical, SlidersHorizontal } from 'lucide-react-native';
import PortfolioChart from './PortfolioChart';
import AssetList from './AssetList';
import { portfolioStats } from '../utils/portfolioData';
import { formatCurrency } from '../utils/formatUtils';

const Dashboard = () => {
    const { totalInvestment, percentChange } = portfolioStats;
    const isPositive = percentChange >= 0;

    return (
        <SafeAreaView className="flex-1 bg-card">
            <View className="flex-1">
                {/* Header */}
                <View className="flex-row items-center justify-between px-6 py-4">
                    <TouchableOpacity className="p-2 -ml-2 rounded-full">
                        <ArrowLeft size={24} color="#111827" />
                    </TouchableOpacity>
                    <Text className="text-lg font-semibold text-textPrimary">My Portfolio</Text>
                    <TouchableOpacity className="p-2 -mr-2 rounded-full">
                        <MoreVertical size={24} color="#111827" />
                    </TouchableOpacity>
                </View>

                <ScrollView showsVerticalScrollIndicator={false}>
                    {/* Main Content */}
                    <View className="px-6 pt-2 pb-6">
                        <View className="items-center mb-6">
                            <Text className="text-sm text-textSecondary mb-1">Total investment</Text>
                            <View className="flex-row items-center gap-3">
                                <Text className="text-[32px] font-bold text-textPrimary">{formatCurrency(totalInvestment)}</Text>
                                <View className={`px-2 py-1 rounded-full ${isPositive ? 'bg-green-50' : 'bg-red-50'}`}>
                                    <Text className={`text-sm font-semibold ${isPositive ? 'text-accent' : 'text-danger'}`}>
                                        {isPositive ? '+' : ''}{percentChange.toFixed(2)}%
                                    </Text>
                                </View>
                            </View>
                        </View>

                        {/* Chart Section */}
                        <View className="h-[300px] mb-6 relative -mx-6">
                            <View className="absolute top-5 left-6 z-10 bg-green-900 rounded-lg px-3 py-1.5 self-start shadow-sm">
                                <Text className="text-white text-sm font-semibold">
                                    {formatCurrency(portfolioStats.currentPrice)}
                                </Text>
                            </View>
                            <PortfolioChart />
                        </View>

                        {/* Timeframe Selector */}
                        <View className="flex-row justify-between mb-8 px-2">
                            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, index) => (
                                <TouchableOpacity key={month}>
                                    <Text className={`text-sm ${index === 2 ? 'font-bold text-textPrimary' : 'font-medium text-textSecondary'}`}>
                                        {month}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* Action Buttons */}
                        <View className="flex-row items-center gap-3 mb-8">
                            <TouchableOpacity className="px-5 py-2.5 bg-indigo-600 rounded-full shadow-sm shadow-indigo-600/30">
                                <Text className="text-white font-semibold text-sm">Finance</Text>
                            </TouchableOpacity>
                            <TouchableOpacity className="px-5 py-2.5 bg-gray-50 rounded-full">
                                <Text className="text-textSecondary font-semibold text-sm">Finance</Text>
                            </TouchableOpacity>
                            <View className="flex-1" />
                            <TouchableOpacity className="p-2 rounded-full bg-gray-50">
                                <SlidersHorizontal size={20} color="#111827" />
                            </TouchableOpacity>
                        </View>

                        {/* Asset List */}
                        <AssetList />

                        {/* Bottom Spacer */}
                        <View className="h-10" />
                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    );
};

export default Dashboard;
