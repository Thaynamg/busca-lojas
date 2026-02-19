import React, { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import SearchForm from './components/SearchForm';
import CompanyList from './components/CompanyList';
import { runLangflow } from './services/langflow';

function App() {
  const [companies, setCompanies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (city) => {
    setIsLoading(true);
    setError(null);
    setHasSearched(true);
    setCompanies([]);

    try {
      const response = await runLangflow(city);
      console.log("Full Langflow Response:", response); // DEBUG

      let resultData = [];
      let parseSuccess = false;

      // Improved parsing logic for Langflow response
      // Check for the expected nested structure
      let text = null;
      if (response && response.outputs && Array.isArray(response.outputs) && response.outputs.length > 0) {
        const flowOutputs = response.outputs[0].outputs;
        if (flowOutputs && Array.isArray(flowOutputs) && flowOutputs.length > 0) {
          const flowOutput = flowOutputs[0];
          // Try different paths where the text might be located
          if (flowOutput.results?.message?.data?.text) {
            text = flowOutput.results.message.data.text;
          } else if (flowOutput.results?.message?.text) {
            text = flowOutput.results.message.text;
          } else if (flowOutput.outputs?.message?.message?.text) {
            text = flowOutput.outputs.message.message.text;
          } else if (flowOutput.messages?.[0]?.message) {
            text = flowOutput.messages[0].message;
          }
        }
      }

      if (text) {
        try {
          console.log("Raw text to parse:", text); // DEBUG

          // Clean up markdown code blocks if present
          // Handle '```json', '```JSON', '```', and surrounding whitespace
          text = text.replace(/^```json\s*/i, '').replace(/^```\s*/, '').replace(/\s*```$/, '');

          // Attempt to parse JSON
          const parsed = JSON.parse(text);
          console.log("Parsed JSON:", parsed); // DEBUG

          // Handle both direct array and object with results key
          if (parsed.results && Array.isArray(parsed.results)) {
            resultData = parsed.results;
            parseSuccess = true;
          } else if (Array.isArray(parsed)) {
            resultData = parsed;
            parseSuccess = true;
          } else {
            console.warn("Parsed data structure is not recognized:", parsed);
            setError(`Parsed JSON is not an array (Check console): ${JSON.stringify(parsed).substring(0, 100)}...`);
          }

        } catch (e) {
          console.warn("Could not parse Langflow response as JSON", e);
          setError(`JSON Parse Error: ${e.message}`);
        }
      } else {
        // Fallback: Check if the response IS the data (maybe user endpoint returns direct JSON)
        if (response.results && Array.isArray(response.results)) {
          resultData = response.results;
          parseSuccess = true;
        } else {
          console.warn("Response structure mismatch", response);
          setError(`Structure mismatch. Received: ${JSON.stringify(response, null, 2)}`);
        }
      }

      if (parseSuccess) {
        setCompanies(resultData);
      } else if (!error) {
        // If we didn't set a specific error above but failed to match
        // (Result data is empty and no error set yet)
        if (resultData.length === 0) {
          // Only set error if we really found nothing
          // (Wait, I modified this logic block, error might be set inside else blocks)
        }
      }

    } catch (err) {
      console.error(err);
      setError('Failed to fetch companies. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-4xl space-y-8 flex flex-col items-center">

        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-blue-100 rounded-full">
              <ShoppingBag className="h-10 w-10 text-blue-600" />
            </div>
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
            Bed, Table & Bath Finder
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find the best shops for your home in your city.
          </p>
        </div>

        {/* Search Section */}
        <SearchForm onSearch={handleSearch} isLoading={isLoading} />

        {/* Status Messages */}
        {error && (
          <div className="w-full p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg text-center">
            {error}
          </div>
        )}

        {/* Results Section */}
        {!isLoading && hasSearched && (
          <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Results</h2>
              <span className="text-sm text-gray-500">{companies.length} companies found</span>
            </div>
            <CompanyList companies={companies} />
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full animate-pulse">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-40 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
