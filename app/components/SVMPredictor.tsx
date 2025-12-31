'use client'

import { useState } from 'react'

interface SVMPredictorProps {
  model: any
}

export default function SVMPredictor({ model }: SVMPredictorProps) {
  const [input, setInput] = useState('')
  const [predictions, setPredictions] = useState<Array<{ input: string; prediction: number }>>([])

  const makePrediction = () => {
    try {
      const features = input.split(',').map(f => parseFloat(f.trim()))

      if (features.some(isNaN)) {
        alert('Please enter valid numbers separated by commas')
        return
      }

      const prediction = model.predict([features])[0]

      setPredictions([
        { input, prediction },
        ...predictions
      ])

      setInput('')
    } catch (error: any) {
      alert(`Error: ${error.message}`)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Make Predictions</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Input Features (comma-separated)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && makePrediction()}
              placeholder="e.g., 3.5, 4.2"
              className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={makePrediction}
              className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition font-semibold"
            >
              Predict
            </button>
          </div>
        </div>

        {predictions.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold mb-2 text-gray-700">Recent Predictions</h3>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {predictions.map((pred, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center p-3 bg-gray-50 rounded-md border border-gray-200"
                >
                  <span className="text-sm text-gray-600 font-mono">
                    [{pred.input}]
                  </span>
                  <span className={`font-bold px-3 py-1 rounded-full ${
                    pred.prediction === 0
                      ? 'bg-purple-100 text-purple-800'
                      : 'bg-orange-100 text-orange-800'
                  }`}>
                    Class {pred.prediction}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={() => setPredictions([])}
              className="mt-3 text-sm text-red-600 hover:text-red-800 underline"
            >
              Clear History
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
