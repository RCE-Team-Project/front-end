// components/ChartContainer.tsx
import React, { ReactNode } from 'react';

interface ChartContainerProps {
  title: string;
  chartType: string;
  description: string;
  children?: ReactNode;
}

const ChartContainer: React.FC<ChartContainerProps> = ({ title, chartType, description, children }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-xl border border-gray-100 h-full flex flex-col transition duration-300 hover:shadow-2xl">
      <h3 className="text-xl font-bold text-gray-800 mb-1 flex items-center">
        {title}
        <span className="ml-2 text-sm font-medium text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full">{chartType}</span>
      </h3>
      <p className="text-sm text-gray-500 mb-4">{description}</p>
      <div className="grow flex items-center justify-center">
        {children ? children : (
          <div className="text-center text-gray-400 p-8 border-2 border-dashed border-gray-200 w-full h-full flex items-center justify-center rounded-md">
            <p>⚠️ 차트 {title} 내용 구현 필요</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChartContainer;