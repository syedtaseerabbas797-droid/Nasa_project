import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

export default function ARMSApp() {
  const [activeSection, setActiveSection] = useState('home');
  const [astronautData, setAstronautData] = useState({});
  const [survival, setSurvival] = useState(0);
  const [nasaImage, setNasaImage] = useState(null);
  const [aiRecommendation, setAiRecommendation] = useState('');
  const [loading, setLoading] = useState(false);
  const [missionData, setMissionData] = useState([]);
  const [selectedMission, setSelectedMission] = useState(null);

  // Generate real-time astronaut data
  const generateAstronautData = () => {
    const data = {
      'Heart Rate': Math.floor(Math.random() * (120 - 60) + 60),
      'Oxygen Saturation': parseFloat((Math.random() * (100 - 85) + 85).toFixed(1)),
      'Blood Pressure Sys': Math.floor(Math.random() * (120 - 90) + 90),
      'Blood Pressure Dia': Math.floor(Math.random() * (80 - 60) + 60),
      'Respiratory Rate': Math.floor(Math.random() * (20 - 12) + 12),
      'Hydration Level': parseFloat((Math.random() * (100 - 40) + 40).toFixed(1)),
      'Battery Level': Math.floor(Math.random() * (100 - 10) + 10),
      'Food Supply': Math.floor(Math.random() * (10 - 1) + 1),
      'Water Supply': Math.floor(Math.random() * (50 - 1) + 1),
    };
    setAstronautData(data);
    
    // Calculate survival time
    const o = data['Oxygen Saturation'] / 100;
    const h = data['Hydration Level'] / 100;
    const b = data['Battery Level'] / 100;
    const f = data['Food Supply'] / 10;
    setSurvival(parseFloat(((o + h + b + f) * 10).toFixed(2)));
  };

  // Fetch NASA APOD
  const fetchNasaImage = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY');
      const data = await response.json();
      setNasaImage(data);
    } catch (error) {
      setNasaImage({
        url: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4',
        title: 'Fallback Space Image',
        explanation: 'Unable to fetch NASA image. Showing fallback space imagery.'
      });
    }
    setLoading(false);
  };

  // Generate AI recommendation
  const generateAIRecommendation = async () => {
    setLoading(true);
    setAiRecommendation('');
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const criticalIssues = [];
    if (astronautData['Oxygen Saturation'] < 90) criticalIssues.push('Low oxygen saturation detected');
    if (astronautData['Battery Level'] < 20) criticalIssues.push('Critical battery level');
    if (astronautData['Hydration Level'] < 50) criticalIssues.push('Dehydration risk');
    if (astronautData['Food Supply'] < 3) criticalIssues.push('Low food reserves');

    let recommendation = 'AI SURVIVAL OPTIMIZATION RECOMMENDATIONS:\n\n';
    
    if (criticalIssues.length > 0) {
      recommendation += 'CRITICAL ALERTS:\n';
      criticalIssues.forEach(issue => {
        recommendation += '• ' + issue + '\n';
      });
      recommendation += '\n';
    }

    recommendation += 'IMMEDIATE ACTIONS:\n';
    if (astronautData['Oxygen Saturation'] < 95) {
      recommendation += '• Check life support systems and oxygen generators\n';
      recommendation += '• Reduce physical activity to conserve oxygen\n';
    }
    if (astronautData['Battery Level'] < 30) {
      recommendation += '• Switch to power-saving mode\n';
      recommendation += '• Disable non-essential systems\n';
    }
    if (astronautData['Hydration Level'] < 60) {
      recommendation += '• Increase water intake immediately\n';
      recommendation += '• Monitor hydration levels hourly\n';
    }
    if (astronautData['Food Supply'] < 5) {
      recommendation += '• Ration food supplies carefully\n';
      recommendation += '• Prioritize high-energy foods\n';
    }

    recommendation += '\nOPTIMIZATION STRATEGIES:\n';
    recommendation += '• Maintain regular sleep cycles (7-8 hours)\n';
    recommendation += '• Perform light exercise to maintain cardiovascular health\n';
    recommendation += '• Regular system diagnostics every 6 hours\n';
    recommendation += '• Keep emergency protocols readily accessible\n';
    recommendation += '\nEstimated Survival Time: ' + survival + ' hours\n';
    recommendation += survival < 24 ? 'Emergency protocols should be activated!' : 'Current status stable but monitor continuously.';

    setAiRecommendation(recommendation);
    setLoading(false);
  };

  // Generate sample mission data
  const generateMissionData = () => {
    const missions = [
      { id: 'MARS-2024', name: 'Mars Exploration', target: 'Mars', distance: 0.00001, cost: 2.5, success: 78, crew: 6 },
      { id: 'MOON-2024', name: 'Lunar Base Alpha', target: 'Moon', distance: 0.0000001, cost: 1.2, success: 92, crew: 4 },
      { id: 'ISS-2024', name: 'ISS Resupply', target: 'ISS', distance: 0.00000001, cost: 0.5, success: 98, crew: 3 },
      { id: 'EUROPA-2025', name: 'Europa Survey', target: 'Europa', distance: 0.00004, cost: 4.8, success: 65, crew: 8 },
      { id: 'TITAN-2026', name: 'Titan Expedition', target: 'Titan', distance: 0.00008, cost: 6.2, success: 58, crew: 10 },
    ];
    setMissionData(missions);
  };

  useEffect(() => {
    generateAstronautData();
    fetchNasaImage();
    generateMissionData();
    
    const interval = setInterval(() => {
      if (activeSection === 'dashboard') {
        generateAstronautData();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [activeSection]);

  // Navigation component
  const Navigation = () => (
    <nav className="fixed top-0 w-full z-50 bg-black/30 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-xl font-bold">A</span>
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            ARMS
          </span>
        </div>
        
        <div className="hidden md:flex gap-6">
          {['home', 'dashboard', 'analytics', 'nasa'].map(section => (
            <button
              key={section}
              onClick={() => setActiveSection(section)}
              className={`px-4 py-2 rounded-lg transition-all ${
                activeSection === section 
                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50' 
                  : 'hover:text-blue-400'
              }`}
            >
              {section === 'home' && '🏠 Home'}
              {section === 'dashboard' && '🛰️ Dashboard'}
              {section === 'analytics' && '📊 Analytics'}
              {section === 'nasa' && '🌌 NASA'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-400">System Online</span>
        </div>
      </div>
    </nav>
  );

  // Home Section
  const HomeSection = () => (
    <div className="min-h-screen pt-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Autonomous Resource
            </span>
            <br />
            <span className="text-white">Management System</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Advanced AI-powered platform for real-time astronaut health monitoring, mission analytics, 
            and space exploration insights.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              title: '🛰️ ARMS Dashboard',
              desc: 'Real-time astronaut vitals and survival estimation with AI-powered recommendations',
              action: () => setActiveSection('dashboard')
            },
            {
              title: '📊 Analytics',
              desc: 'Mission dataset analysis with comprehensive insights and performance metrics',
              action: () => setActiveSection('analytics')
            },
            {
              title: '🌌 NASA Imagery',
              desc: 'Explore daily astronomy pictures and space phenomena from NASA',
              action: () => setActiveSection('nasa')
            }
          ].map((item, idx) => (
            <div
              key={idx}
              onClick={item.action}
              className="p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all cursor-pointer hover:transform hover:scale-105"
            >
              <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
              <button className="mt-4 text-blue-400 hover:text-blue-300 transition-colors">
                Explore →
              </button>
            </div>
          ))}
        </div>

        {nasaImage && (
          <div className="rounded-3xl overflow-hidden border border-white/10">
            <img 
              src={nasaImage.url} 
              alt={nasaImage.title}
              className="w-full h-96 object-cover"
            />
            <div className="p-6 bg-white/5 backdrop-blur-sm">
              <h3 className="text-xl font-bold mb-2">{nasaImage.title}</h3>
              <p className="text-gray-400 text-sm">{nasaImage.explanation && nasaImage.explanation.substring(0, 200)}...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Dashboard Section
  const DashboardSection = () => {
    const chartData = Object.entries(astronautData).map(([key, value]) => ({
      name: key.replace(' Level', '').replace(' Rate', ''),
      value: typeof value === 'number' ? value : 0
    })).filter(item => item.name !== 'Blood Pressure Sys' && item.name !== 'Blood Pressure Dia');

    const statusColor = survival > 48 ? 'text-green-400' : survival > 24 ? 'text-yellow-400' : 'text-red-400';

    return (
      <div className="min-h-screen pt-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">🛰️ Real-Time Astronaut Monitor</h1>

          <div className="mb-8 p-8 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-3xl border border-white/20">
            <div className="text-center">
              <div className="text-sm text-gray-400 mb-2">Predicted Survival Time</div>
              <div className={'text-6xl font-bold ' + statusColor}>{survival} Hours</div>
              <div className="mt-4 text-sm text-gray-400">
                {survival < 24 && '🚨 Critical - Immediate action required'}
                {survival >= 24 && survival < 48 && '⚠️ Warning - Monitor closely'}
                {survival >= 48 && '✅ Stable - Continue monitoring'}
              </div>
            </div>
          </div>

          {(astronautData['Oxygen Saturation'] < 90 || astronautData['Battery Level'] < 20) && (
            <div className="mb-8 p-6 bg-red-500/20 border border-red-500/50 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🚨</span>
                <div>
                  <div className="font-bold text-red-400">CRITICAL ALERT</div>
                  <div className="text-sm text-gray-300">
                    {astronautData['Oxygen Saturation'] < 90 && 'Low Oxygen Saturation detected! '}
                    {astronautData['Battery Level'] < 20 && 'Critical Battery Level! '}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold mb-4">Health & Resource Metrics</h2>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(astronautData).map(([key, value]) => {
                  if (key === 'Blood Pressure Sys' || key === 'Blood Pressure Dia') return null;
                  
                  const isLow = 
                    (key === 'Oxygen Saturation' && value < 90) ||
                    (key === 'Battery Level' && value < 20) ||
                    (key === 'Hydration Level' && value < 50) ||
                    (key === 'Food Supply' && value < 3);

                  return (
                    <div 
                      key={key}
                      className={'p-4 rounded-xl border ' + (isLow 
                          ? 'bg-red-500/10 border-red-500/30' 
                          : 'bg-white/5 border-white/10')}
                    >
                      <div className="text-xs text-gray-400 mb-1">{key}</div>
                      <div className={'text-2xl font-bold ' + (isLow ? 'text-red-400' : 'text-white')}>
                        {value}
                        {key.includes('Level') && '%'}
                        {key === 'Heart Rate' && ' BPM'}
                        {key === 'Respiratory Rate' && ' BPM'}
                        {key === 'Food Supply' && ' Days'}
                        {key === 'Water Supply' && ' L'}
                      </div>
                    </div>
                  );
                })}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-xs text-gray-400 mb-1">Blood Pressure</div>
                  <div className="text-2xl font-bold">
                    {astronautData['Blood Pressure Sys']}/{astronautData['Blood Pressure Dia']}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
              <h3 className="text-xl font-bold mb-4">Resource Overview</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                  <XAxis dataKey="name" stroke="#888" angle={-45} textAnchor="end" height={100} />
                  <YAxis stroke="#888" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
                  />
                  <Bar dataKey="value" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl border border-purple-500/30">
            <h2 className="text-2xl font-bold mb-4">🤖 AI Advisor</h2>
            {aiRecommendation ? (
              <div className="whitespace-pre-line text-gray-300 text-sm leading-relaxed">
                {aiRecommendation}
              </div>
            ) : (
              <button
                onClick={generateAIRecommendation}
                disabled={loading}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50"
              >
                {loading ? 'Analyzing...' : 'Get AI Recommendations'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Analytics Section
  const AnalyticsSection = () => {
    const missionChartData = missionData.map(m => ({
      name: m.id,
      success: m.success,
      cost: m.cost,
      crew: m.crew
    }));

    return (
      <div className="min-h-screen pt-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">📊 Mission Analytics Dashboard</h1>

          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="p-6 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl border border-blue-500/30">
              <div className="text-sm text-gray-400">Total Missions</div>
              <div className="text-3xl font-bold text-blue-400">{missionData.length}</div>
            </div>
            <div className="p-6 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl border border-green-500/30">
              <div className="text-sm text-gray-400">Avg Success Rate</div>
              <div className="text-3xl font-bold text-green-400">
                {missionData.length > 0 ? (missionData.reduce((acc, m) => acc + m.success, 0) / missionData.length).toFixed(1) : 0}%
              </div>
            </div>
            <div className="p-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl border border-purple-500/30">
              <div className="text-sm text-gray-400">Total Cost</div>
              <div className="text-3xl font-bold text-purple-400">
                ${missionData.reduce((acc, m) => acc + m.cost, 0).toFixed(1)}B
              </div>
            </div>
            <div className="p-6 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-xl border border-orange-500/30">
              <div className="text-sm text-gray-400">Total Crew</div>
              <div className="text-3xl font-bold text-orange-400">
                {missionData.reduce((acc, m) => acc + m.crew, 0)}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
              <h3 className="text-xl font-bold mb-4">Mission Success Rates</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={missionChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                  <XAxis dataKey="name" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }} />
                  <Bar dataKey="success" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
              <h3 className="text-xl font-bold mb-4">Cost vs Crew Size</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={missionChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                  <XAxis dataKey="name" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }} />
                  <Legend />
                  <Line type="monotone" dataKey="cost" stroke="#8b5cf6" strokeWidth={2} />
                  <Line type="monotone" dataKey="crew" stroke="#ec4899" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
            <h2 className="text-2xl font-bold mb-6">Mission Database</h2>
            <div className="grid gap-4">
              {missionData.map(mission => (
                <div
                  key={mission.id}
                  onClick={() => setSelectedMission(mission)}
                  className="p-6 bg-white/5 rounded-xl border border-white/10 hover:border-blue-500/50 transition-all cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="text-xl font-bold text-blue-400">{mission.id}</div>
                      <div className="text-gray-400">{mission.name}</div>
                    </div>
                    <div className={'px-3 py-1 rounded-full text-sm ' + (
                      mission.success > 80 ? 'bg-green-500/20 text-green-400' :
                      mission.success > 60 ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    )}>
                      {mission.success}% Success
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div>
                      <div className="text-gray-400">Target</div>
                      <div className="font-semibold">{mission.target}</div>
                    </div>
                    <div>
                      <div className="text-gray-400">Distance</div>
                      <div className="font-semibold">{mission.distance} LY</div>
                    </div>
                    <div>
                      <div className="text-gray-400">Cost</div>
                      <div className="font-semibold">${mission.cost}B</div>
                    </div>
                    <div>
                      <div className="text-gray-400">Crew</div>
                      <div className="font-semibold">{mission.crew}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedMission && (
            <div className="mt-8 p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl border border-purple-500/30">
              <h2 className="text-2xl font-bold mb-4">🧠 AI Mission Insights: {selectedMission.id}</h2>
              <div className="space-y-3 text-gray-300">
                <p><strong>Analysis:</strong> Mission {selectedMission.id} targeting {selectedMission.target} shows a {selectedMission.success}% success probability.</p>
                <p><strong>Cost Efficiency:</strong> At ${selectedMission.cost}B for {selectedMission.crew} crew members, the per-person investment is ${(selectedMission.cost / selectedMission.crew).toFixed(2)}B.</p>
                <p><strong>Risk Assessment:</strong> {
                  selectedMission.success > 80 ? 'Low risk - Excellent mission parameters and high success probability.' :
                  selectedMission.success > 60 ? 'Moderate risk - Consider additional safety protocols and backup systems.' :
                  'High risk - Comprehensive risk mitigation strategies required. Consider mission redesign.'
                }</p>
                <p><strong>Recommendations:</strong></p>
                <ul className="list-disc list-inside ml-4 space-y-1">
                  {selectedMission.distance > 0.00005 && <li>Extended mission duration requires advanced life support systems</li>}
                  {selectedMission.crew > 8 && <li>Large crew size demands enhanced resource management</li>}
                  {selectedMission.cost > 5 && <li>High-cost mission - ensure rigorous testing and validation</li>}
                  {selectedMission.success < 70 && <li>Implement additional redundancy systems to improve success rate</li>}
                  <li>Regular crew training simulations recommended</li>
                  <li>Establish clear communication protocols with mission control</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // NASA Section
  const NASASection = () => (
    <div className="min-h-screen pt-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">🌌 NASA Astronomy Picture of the Day</h1>
        
        {loading ? (
          <div className="flex items-center justify-center h-96">
            <div className="text-xl text-gray-400">Loading NASA imagery...</div>
          </div>
        ) : nasaImage ? (
          <div className="space-y-6">
            <div className="rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
              <img 
                src={nasaImage.url} 
                alt={nasaImage.title}
                className="w-full h-[600px] object-cover"
              />
            </div>
            
            <div className="p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
              <h2 className="text-3xl font-bold mb-4">{nasaImage.title}</h2>
              {nasaImage.date && (
                <div className="text-sm text-gray-400 mb-4">📅 {nasaImage.date}</div>
              )}
              <p className="text-gray-300 leading-relaxed">{nasaImage.explanation}</p>
              {nasaImage.copyright && (
                <div className="mt-4 text-sm text-gray-400">
                  📸 Copyright: {nasaImage.copyright}
                </div>
              )}
            </div>

            <button
              onClick={fetchNasaImage}
              className="w-full px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl hover:shadow-lg hover:shadow-purple-500/50 transition-all"
            >
              🔄 Refresh Image
            </button>
          </div>
        ) : (
          <div className="text-center text-gray-400">Failed to load NASA image</div>
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-black text-white min-h-screen">
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-purple-900/20 to-black"></div>
        <div className="stars absolute inset-0">
          {[...Array(100)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white rounded-full animate-pulse"
              style={{
                width: Math.random() * 2 + 1 + 'px',
                height: Math.random() * 2 + 1 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                animationDelay: Math.random() * 3 + 's',
                animationDuration: Math.random() * 3 + 2 + 's',
              }}
            ></div>
          ))}
        </div>
      </div>

      <div className="relative z-10">
        <Navigation />
        {activeSection === 'home' && <HomeSection />}
        {activeSection === 'dashboard' && <DashboardSection />}
        {activeSection === 'analytics' && <AnalyticsSection />}
        {activeSection === 'nasa' && <NASASection />}
      </div>
    </div>
  );
}