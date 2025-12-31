'use client'

import { useState } from 'react'
import SVM from 'ml-svm'

interface SVMTrainerProps {
  onModelTrained: (model: any, data: any) => void
}

export default function SVMTrainer({ onModelTrained }: SVMTrainerProps) {
  const [trainingInput, setTrainingInput] = useState('')
  const [kernelType, setKernelType] = useState<'linear' | 'rbf' | 'polynomial'>('rbf')
  const [C, setC] = useState(1)
  const [gamma, setGamma] = useState(0.1)
  const [degree, setDegree] = useState(3)
  const [status, setStatus] = useState('')
  const [accuracy, setAccuracy] = useState<number | null>(null)

  const generateSampleData = () => {
    // Generate sample 2D classification data
    const samples = 100
    const X: number[][] = []
    const y: number[] = []

    // Class 0: points around (2, 2)
    for (let i = 0; i < samples / 2; i++) {
      X.push([
        2 + Math.random() * 2 - 1,
        2 + Math.random() * 2 - 1
      ])
      y.push(0)
    }

    // Class 1: points around (5, 5)
    for (let i = 0; i < samples / 2; i++) {
      X.push([
        5 + Math.random() * 2 - 1,
        5 + Math.random() * 2 - 1
      ])
      y.push(1)
    }

    const dataStr = X.map((x, i) => `${x[0].toFixed(2)},${x[1].toFixed(2)},${y[i]}`).join('\n')
    setTrainingInput(dataStr)
  }

  const trainModel = () => {
    try {
      setStatus('Training model...')
      setAccuracy(null)

      // Parse input data
      const lines = trainingInput.trim().split('\n')
      const X: number[][] = []
      const y: number[] = []

      for (const line of lines) {
        const parts = line.split(',').map(p => parseFloat(p.trim()))
        if (parts.length < 2) continue

        const features = parts.slice(0, -1)
        const label = parts[parts.length - 1]

        X.push(features)
        y.push(label)
      }

      if (X.length === 0) {
        setStatus('Error: No valid data found')
        return
      }

      // Train SVM model
      const options: any = {
        C: C,
        kernel: kernelType,
      }

      if (kernelType === 'rbf') {
        options.gamma = gamma
      } else if (kernelType === 'polynomial') {
        options.degree = degree
        options.gamma = gamma
      }

      const classifier = new SVM(options)
      classifier.train(X, y)

      // Calculate training accuracy
      const predictions = X.map(x => classifier.predict([x])[0])
      const correct = predictions.filter((pred, i) => pred === y[i]).length
      const acc = (correct / y.length) * 100

      setAccuracy(acc)
      setStatus(`Model trained successfully! Training accuracy: ${acc.toFixed(2)}%`)

      onModelTrained(classifier, { X, y, predictions })
    } catch (error: any) {
      setStatus(`Error: ${error.message}`)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Train SVM Model</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Kernel Type
          </label>
          <select
            value={kernelType}
            onChange={(e) => setKernelType(e.target.value as any)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
          >
            <option value="linear">Linear</option>
            <option value="rbf">RBF (Radial Basis Function)</option>
            <option value="polynomial">Polynomial</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              C (Regularization)
            </label>
            <input
              type="number"
              value={C}
              onChange={(e) => setC(parseFloat(e.target.value))}
              step="0.1"
              min="0.01"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {(kernelType === 'rbf' || kernelType === 'polynomial') && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Gamma
              </label>
              <input
                type="number"
                value={gamma}
                onChange={(e) => setGamma(parseFloat(e.target.value))}
                step="0.01"
                min="0.001"
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {kernelType === 'polynomial' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Degree
              </label>
              <input
                type="number"
                value={degree}
                onChange={(e) => setDegree(parseInt(e.target.value))}
                min="1"
                max="10"
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Training Data (format: feature1,feature2,...,label)
          </label>
          <textarea
            value={trainingInput}
            onChange={(e) => setTrainingInput(e.target.value)}
            placeholder="2.5,3.1,0&#10;5.2,4.8,1&#10;..."
            rows={8}
            className="w-full p-2 border border-gray-300 rounded-md font-mono text-sm focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={generateSampleData}
            className="mt-2 text-sm text-blue-600 hover:text-blue-800 underline"
          >
            Generate Sample Data
          </button>
        </div>

        <button
          onClick={trainModel}
          className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition font-semibold"
        >
          Train Model
        </button>

        {status && (
          <div className={`p-3 rounded-md ${
            status.includes('Error')
              ? 'bg-red-100 text-red-800'
              : 'bg-green-100 text-green-800'
          }`}>
            {status}
          </div>
        )}

        {accuracy !== null && (
          <div className="p-4 bg-blue-50 rounded-md">
            <div className="text-sm text-gray-600">Training Accuracy</div>
            <div className="text-3xl font-bold text-blue-600">{accuracy.toFixed(2)}%</div>
          </div>
        )}
      </div>
    </div>
  )
}
