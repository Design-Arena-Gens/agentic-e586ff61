'use client'

import { useState } from 'react'
import SVMTrainer from './components/SVMTrainer'
import SVMPredictor from './components/SVMPredictor'
import DataVisualizer from './components/DataVisualizer'

export default function Home() {
  const [trainedModel, setTrainedModel] = useState<any>(null)
  const [trainingData, setTrainingData] = useState<any>(null)

  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-800">
          SVM Model Training & Prediction
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Support Vector Machine for Classification and Regression
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <SVMTrainer
              onModelTrained={(model, data) => {
                setTrainedModel(model)
                setTrainingData(data)
              }}
            />

            {trainedModel && (
              <SVMPredictor model={trainedModel} />
            )}
          </div>

          <div>
            {trainingData && (
              <DataVisualizer
                data={trainingData.X}
                labels={trainingData.y}
                predictions={trainingData.predictions}
              />
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
