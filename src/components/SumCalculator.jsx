import React, {useState} from "react";

function SumCalculator(){
    const [number1, setNumber1] = useState("");
    const [number2, setNumber2] = useState("");
    const [result, setResult] = useState(null);
    const [error, setError] = useState("");

    const handleCalculate = () => {
        if (number1.trim() === "" || number2.trim() === "") {
            setError("Please enter both numbers!");
            setResult(null);
            return;
        }

        const num1 = parseFloat(number1);
        const num2 = parseFloat(number2);

        if (isNaN(num1) || isNaN(num2)){
            setError("Invalid input!");
            setResult(null);
            return;
        }

        setError("");
        setResult(num1 + num2);
    };

    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="bg-white shadow rounded p-6 w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl">
                <h2 className="text-2xl md:text-3xl font-bold text-center text-blue-600 mb-6">
                    Sum Calculator
                </h2>

                <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-1 text-sm text-left md:text-base">
                        Number 1:
                    </label>
                    <input 
                        type="text"
                        value={number1}
                        onChange={(e) => setNumber1(e.target.value)}
                        placeholder="Enter first number"
                        className="w-full border border-gray-300 rounded px-3 py-2 md:py-3 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-1 text-sm text-left md:text-base">
                        Number 2:
                    </label>
                    <input 
                        type="text"
                        value={number2}
                        onChange={(e) => setNumber2(e.target.value)}
                        placeholder="Enter first number"
                        className="w-full border border-gray-300 rounded px-3 py-2 md:py-3 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <button 
                    onClick={handleCalculate}
                    className="w-full bg-blue-600 text-white font-semibold py-2 md:py-3 rounded hover:bg-blue-700 transition-all duration-200"
                >
                    Calculate Sum
                </button>

                {error && (
                    <p className="text-red-500 text-sm md:text-base mt-3 text-center">{error}</p>
                )}

                {result != null && (
                    <p className="text-lg md:text-xl text-center text-gray-800 mt-4">
                        Result: <strong className="text-blue-600">{result}</strong>
                    </p>
                )}
            </div>
        </div>
    );
}

export default SumCalculator;