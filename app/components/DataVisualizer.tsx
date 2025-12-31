'use client'

import { useEffect, useRef } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Scatter } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

interface DataVisualizerProps {
  data: number[][]
  labels: number[]
  predictions: number[]
}

export default function DataVisualizer({ data, labels, predictions }: DataVisualizerProps) {
  // Separate data by class
  const class0Data = data
    .map((point, idx) => ({ x: point[0], y: point[1], label: labels[idx], pred: predictions[idx] }))
    .filter(p => p.label === 0)

  const class1Data = data
    .map((point, idx) => ({ x: point[0], y: point[1], label: labels[idx], pred: predictions[idx] }))
    .filter(p => p.label === 1)

  // Separate correct and incorrect predictions
  const class0Correct = class0Data.filter(p => p.pred === p.label)
  const class0Incorrect = class0Data.filter(p => p.pred !== p.label)
  const class1Correct = class1Data.filter(p => p.pred === p.label)
  const class1Incorrect = class1Data.filter(p => p.pred !== p.label)

  const chartData = {
    datasets: [
      {
        label: 'Class 0 (Correct)',
        data: class0Correct,
        backgroundColor: 'rgba(147, 51, 234, 0.6)',
        borderColor: 'rgba(147, 51, 234, 1)',
        pointRadius: 6,
        pointHoverRadius: 8,
      },
      {
        label: 'Class 0 (Incorrect)',
        data: class0Incorrect,
        backgroundColor: 'rgba(147, 51, 234, 0.2)',
        borderColor: 'rgba(239, 68, 68, 1)',
        borderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        pointStyle: 'cross',
      },
      {
        label: 'Class 1 (Correct)',
        data: class1Correct,
        backgroundColor: 'rgba(249, 115, 22, 0.6)',
        borderColor: 'rgba(249, 115, 22, 1)',
        pointRadius: 6,
        pointHoverRadius: 8,
      },
      {
        label: 'Class 1 (Incorrect)',
        data: class1Incorrect,
        backgroundColor: 'rgba(249, 115, 22, 0.2)',
        borderColor: 'rgba(239, 68, 68, 1)',
        borderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        pointStyle: 'cross',
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'SVM Classification Results',
        font: {
          size: 18,
          weight: 'bold' as const,
        },
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            return `(${context.parsed.x.toFixed(2)}, ${context.parsed.y.toFixed(2)})`
          }
        }
      }
    },
    scales: {
      x: {
        type: 'linear' as const,
        position: 'bottom' as const,
        title: {
          display: true,
          text: 'Feature 1',
          font: {
            size: 14,
          }
        },
      },
      y: {
        title: {
          display: true,
          text: 'Feature 2',
          font: {
            size: 14,
          }
        },
      },
    },
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Data Visualization</h2>

      <div className="h-96">
        <Scatter data={chartData} options={options} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="p-3 bg-purple-50 rounded-md">
          <div className="text-sm text-gray-600">Class 0 Points</div>
          <div className="text-2xl font-bold text-purple-600">{class0Data.length}</div>
        </div>
        <div className="p-3 bg-orange-50 rounded-md">
          <div className="text-sm text-gray-600">Class 1 Points</div>
          <div className="text-2xl font-bold text-orange-600">{class1Data.length}</div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-gray-50 rounded-md">
        <div className="text-sm text-gray-600 mb-2">Classification Summary</div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <span className="text-green-600 font-semibold">✓ Correct:</span>{' '}
            {class0Correct.length + class1Correct.length}
          </div>
          <div>
            <span className="text-red-600 font-semibold">✗ Incorrect:</span>{' '}
            {class0Incorrect.length + class1Incorrect.length}
          </div>
        </div>
      </div>
    </div>
  )
}
