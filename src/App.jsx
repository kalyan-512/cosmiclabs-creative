import { useState } from 'react'

function App() {
  const [formData, setFormData] = useState({
    preset: '',
    message: '',
    brandColors: '#0f172a,#f59e0b',
    size: 'square'
  })
  const [generatedImage, setGeneratedImage] = useState(null)

  const presetOptions = [
    'Modern Minimalist',
    'Bold & Vibrant',
    'Elegant Corporate',
    'Creative Artistic',
    'Tech & Innovation',
    'Vintage Classic'
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleGenerate = () => {
    // Placeholder for generate functionality
    console.log('Generate with:', formData)
    // For demo, we'll set a placeholder image
    setGeneratedImage('https://via.placeholder.com/600x600/0f172a/f59e0b?text=Generated+Image')
  }

  const handleGenerateVariation = () => {
    // Placeholder for generate variation functionality
    console.log('Generate variation with:', formData)
    setGeneratedImage('https://via.placeholder.com/600x600/f59e0b/0f172a?text=Variation+Image')
  }

  const handleDownloadPNG = () => {
    // Placeholder for download functionality
    if (generatedImage) {
      console.log('Downloading PNG:', generatedImage)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          CosmicLabs Creative
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Create Your Design</h2>
            
            <div className="space-y-6">
              {/* Preset Select */}
              <div>
                <label htmlFor="preset" className="block text-sm font-medium text-gray-700 mb-2">
                  Preset
                </label>
                <select
                  id="preset"
                  name="preset"
                  value={formData.preset}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select a preset...</option>
                  {presetOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message Textarea */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your message or description..."
                />
              </div>

              {/* Brand Colors Input */}
              <div>
                <label htmlFor="brandColors" className="block text-sm font-medium text-gray-700 mb-2">
                  Brand Colors
                </label>
                <input
                  type="text"
                  id="brandColors"
                  name="brandColors"
                  value={formData.brandColors}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter color codes (e.g., #0f172a,#f59e0b)"
                />
              </div>

              {/* Size Radio Buttons */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Size
                </label>
                <div className="space-y-2">
                  {[
                    { value: 'square', label: 'Square' },
                    { value: 'story', label: 'Story' },
                    { value: 'landscape', label: 'Landscape' }
                  ].map((option) => (
                    <label key={option.value} className="flex items-center">
                      <input
                        type="radio"
                        name="size"
                        value={option.value}
                        checked={formData.size === option.value}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                      />
                      <span className="ml-2 text-sm text-gray-700">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4">
                <button
                  onClick={handleGenerate}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200"
                >
                  Generate
                </button>
                
                <button
                  onClick={handleGenerateVariation}
                  className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition duration-200"
                >
                  Generate Variation
                </button>
                
                <button
                  onClick={handleDownloadPNG}
                  disabled={!generatedImage}
                  className={`w-full py-2 px-4 rounded-md transition duration-200 ${
                    generatedImage
                      ? 'bg-green-600 text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Download PNG
                </button>
              </div>
            </div>
          </div>

          {/* Preview Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Preview</h2>
            
            <div className="aspect-square bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
              {generatedImage ? (
                <img
                  src={generatedImage}
                  alt="Generated design"
                  className="max-w-full max-h-full object-contain rounded-lg"
                />
              ) : (
                <div className="text-center text-gray-500">
                  <svg className="mx-auto h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-lg font-medium">No image generated yet</p>
                  <p className="text-sm">Click &quot;Generate&quot; to create your design</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App