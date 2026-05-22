import { useState } from "react";
import axios from "axios";

export default function App() {
  const [policy, setPolicy] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [riskLevel, setRiskLevel] = useState("");


  const analyzePolicy = async () => {

    if (!policy) return;

    setLoading(true);

    try {

      const response = await axios.post(
        "https://openrouter.ai/api/v1/chat/completions",

        {
          model: "openai/gpt-3.5-turbo",

          messages: [
            {
              role: "user",
              content: `
Analyze this Terms & Conditions or Privacy Policy.

Find:
- hidden subscriptions
- auto-renewals
- cancellation traps
- data-selling clauses
- arbitration clauses

Also provide:
1. Risk Level (Safe / Suspicious / Dangerous)
2. Why this is risky
3. Important risky sentences

Policy:
${policy}
              `,
            },
          ],
        },

        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
            "Content-Type": "application/json",
          },
        }
      );

      const aiText =
        response.data.choices[0].message.content;

      setResult(aiText);

      if (aiText.toLowerCase().includes("dangerous")) {
        setRiskLevel("Dangerous");

      } else if (
        aiText.toLowerCase().includes("suspicious")
      ) {

        setRiskLevel("Suspicious");

      } else {

        setRiskLevel("Safe");
      }

    } catch (error) {

      console.error(error);

      setResult(
        error.response?.data?.error?.message ||
        "Error analyzing policy."
      );
    }

    setLoading(false);
  };


  const riskColor =
    riskLevel === "Safe"
      ? "bg-green-500"

      : riskLevel === "Suspicious"
      ? "bg-yellow-500 text-black"

      : "bg-red-500";


  return (

    <div className="min-h-screen bg-[#030712] text-white p-6">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="text-center mb-12">

          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            AI Terms & Conditions Risk Scanner
          </h1>

          <p className="text-slate-400 text-xl">
            Detect hidden risks in Terms & Conditions using AI
          </p>

        </div>


        {/* INPUT BOX */}

        <div className="bg-[#0B1120] border border-slate-800 rounded-3xl p-8 shadow-2xl">

          <h2 className="text-2xl font-semibold mb-6">
            Paste Terms & Conditions or Privacy Policy
          </h2>

          <textarea
            placeholder="Paste policy here..."
            className="w-full h-72 bg-[#020617] border border-slate-700 rounded-2xl p-6 text-lg outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
            value={policy}
            onChange={(e) => setPolicy(e.target.value)}
          />

          <div className="flex justify-end mt-6">

            <button
              onClick={analyzePolicy}
              className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:scale-105 transition-all duration-300 px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl"
            >
              {loading ? "Analyzing..." : "✨ Analyze Policy"}
            </button>

          </div>

        </div>


        {/* RESULTS */}

        {result && (

          <div className="mt-10 bg-[#0B1120] border border-slate-800 rounded-3xl p-8">

            <h2 className="text-4xl font-bold mb-8">
              Analysis Result
            </h2>


            <div className="grid lg:grid-cols-3 gap-8">

              {/* LEFT PANEL */}

              <div className="bg-[#111827] rounded-3xl p-6 border border-slate-700">

                <h3 className="text-2xl font-semibold mb-6">
                  Risk Overview
                </h3>


                {/* METER */}

                <div className="relative w-64 h-64 mx-auto mb-6">

                  <div className="absolute inset-0 rounded-full border-[16px] border-slate-700"></div>

                  <div
                    className={`absolute inset-0 rounded-full border-[16px]
                    ${
                      riskLevel === "Safe"
                        ? "border-green-500"

                        : riskLevel === "Suspicious"
                        ? "border-yellow-500"

                        : "border-red-500"
                    }`}
                  ></div>


                  <div className="absolute inset-0 flex items-center justify-center">

                    <div className="text-center">

                      <h1
                        className={`text-4xl font-bold
                        ${
                          riskLevel === "Safe"
                            ? "text-green-400"

                            : riskLevel === "Suspicious"
                            ? "text-yellow-400"

                            : "text-red-400"
                        }`}
                      >
                        {riskLevel}
                      </h1>

                    </div>

                  </div>

                </div>


                <p className="text-slate-400 text-center leading-relaxed">
                  This policy contains potentially risky clauses that
                  users should review carefully.
                </p>


                {/* LEGEND */}

                <div className="flex justify-center gap-4 mt-8">

                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-green-500"></div>
                    <span>Safe</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
                    <span>Suspicious</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-red-500"></div>
                    <span>Dangerous</span>
                  </div>

                </div>

              </div>


              {/* RIGHT PANEL */}

              <div className="lg:col-span-2 space-y-6">

                {/* RISK LEVEL */}

                <div className="bg-[#111827] rounded-2xl p-6 border border-slate-700">

                  <div className="flex items-center gap-4">

                    <h3 className="text-2xl font-semibold">
                      Risk Level
                    </h3>

                    <span
                      className={`${riskColor} px-5 py-2 rounded-xl font-bold`}
                    >
                      ⚠ {riskLevel}
                    </span>

                  </div>

                </div>


                {/* AI RESULT */}

                <div className="bg-[#111827] rounded-2xl p-6 border border-slate-700">

                  <h3 className="text-2xl font-semibold mb-4">
                    AI Analysis
                  </h3>

                  <div className="whitespace-pre-wrap text-slate-300 leading-relaxed text-lg">
                    {result}
                  </div>

                </div>


                {/* TIP */}

                <div className="bg-gradient-to-r from-indigo-900 to-purple-900 rounded-2xl p-6 border border-purple-700">

                  <h3 className="text-2xl font-semibold mb-3">
                    💡 Tip
                  </h3>

                  <p className="text-slate-300 text-lg">
                    Look for auto-renewals, arbitration clauses,
                    cancellation traps, and data-sharing policies.
                  </p>

                </div>

              </div>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}