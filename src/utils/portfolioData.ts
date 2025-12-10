import { parseISO } from 'date-fns';

// Import all JSON files directly
import adaniEnterprises from '../assets/prices/adani-enterprises-limited-eq-new-fv-re-1.json';
import adaniGreen from '../assets/prices/adani-green-energy-limited-eq.json';
import adaniTotalGas from '../assets/prices/adani-total-gas-limited-eq-new-fv-re-1.json';
import epigral from '../assets/prices/epigral-limited-eq.json';
import indraprasthaGas from '../assets/prices/indraprastha-gas-limited-eq-new-fv-rs-2.json';
import jioFinancial from '../assets/prices/jio-financial-services-limited-eq.json';
import jswSteel from '../assets/prices/jsw-steel-limited-eq-new-fv-re-1.json';
import meghmaniOrganics from '../assets/prices/meghmani-organics-limited-eq-new-re-1.json';
import relianceCapital from '../assets/prices/reliance-capital-limited-eq.json';
import relianceHomeFinance from '../assets/prices/reliance-home-finance-limited-eq.json';
import relianceIndustries from '../assets/prices/reliance-industries-limited-eq.json';
import reliancePower from '../assets/prices/reliance-power-limited-eq-new-rs-10.json';
import resurgereMines from '../assets/prices/resurgere-mines-minerals-india-limited-eq-new-fv.json';
import sbi from '../assets/prices/state-bank-of-india-eq-new-re-1.json';
import tataTeleservices from '../assets/prices/tata-teleservices-maharashtra-ltd-eq.json';

const rawAssets = [
    adaniEnterprises,
    adaniGreen,
    adaniTotalGas,
    epigral,
    indraprasthaGas,
    jioFinancial,
    jswSteel,
    meghmaniOrganics,
    relianceCapital,
    relianceHomeFinance,
    relianceIndustries,
    reliancePower,
    resurgereMines,
    sbi,
    tataTeleservices
];

interface Asset {
    symbol: string;
    qty: string;
    candles: Array<[string, number, number, number, number, number, number]>;
}

// Cast to Asset[]
const assets = rawAssets as unknown as Asset[];

// Helper to accumulate candle data
const aggregatedData: Record<string, { close: number }> = {};

assets.forEach(asset => {
    const quantity = parseFloat(asset.qty);
    asset.candles.forEach(candle => {
        const [time, , , , close] = candle;
        if (!aggregatedData[time]) {
            aggregatedData[time] = { close: 0 };
        }
        aggregatedData[time].close += close * quantity;
    });
});

const calculateChange = (current: number, previous: number) => {
    const change = current - previous;
    const changePercent = previous !== 0 ? (change / previous) * 100 : 0;
    return { change, changePercent };
};

// Helper to get latest price data for a single asset
const getAssetStats = (asset: Asset) => {
    const latestCandle = asset.candles[0]; // Index 0 is the newest data point based on file structure

    const latestClose = latestCandle ? latestCandle[4] : 0;
    const previousCandle = asset.candles[1];
    const previousClose = previousCandle ? previousCandle[4] : latestClose;

    const { change, changePercent } = calculateChange(latestClose, previousClose);

    return {
        symbol: asset.symbol,
        currentPrice: latestClose,
        change,
        changePercent,
        isPositive: change >= 0
    };
};

export const assetList = assets.map(getAssetStats);

// Calculate Portfolio Stats

// Convert consolidated data to array for the chart
// Sort by date ascending (oldest first) to calculate changes correctly, then reverse for the UI if needed
const sortedTimestamps = Object.keys(aggregatedData).sort();

export const chartData = sortedTimestamps.map(time => ({
    time,
    close: aggregatedData[time].close,
    dateObj: parseISO(time),
    // For gifted-charts, we need 'value' property
    value: aggregatedData[time].close,
    label: parseISO(time).toLocaleString('default', { month: 'short' }) // simplified label
}));

const latestData = chartData[chartData.length - 1]; // Newest date is LAST in this array
const previousData = chartData[chartData.length - 2];

export const currentPrice = latestData ? latestData.close : 0;
export const totalInvestment = currentPrice; // Total current value of the portfolio

const previousPrice = previousData ? previousData.close : currentPrice;
const { changePercent } = calculateChange(currentPrice, previousPrice);
export { changePercent };

export const portfolioStats = {
    totalInvestment,
    currentPrice,
    percentChange: changePercent
};
