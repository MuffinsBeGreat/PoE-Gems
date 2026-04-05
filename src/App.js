import { useState } from 'react'
import './App.css';
import Button from './components/Button';
import AutoCompleteText from './components/AutoCompleteText';
import RadarChartComponent from './components/RadarChartComponent';
import { Box } from '@mui/material';

import { getImageForDisplayName } from './components/GemImages';
import logo from './images/gems/download.jpg';
import gems from './gems.json';

// TO DO
// Read from the gems.json file
// Get name, description, types, cast_time, stat_requirements
// Get pictures of each gem card or the skill itself

function App() {
  const [currentSkill, setCurrentSkill] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const handleRandom = () => {
    const gemList = Object.values(gems).filter(
      gem =>
        gem.display_name && 
        gem.per_level?.["1"] &&
        !gem.is_support
    );

    if (gemList.length === 0) return;

    const randomIndex = Math.floor(Math.random() * gemList.length);
    const randomGem = gemList[randomIndex];

    setInputValue(randomGem.display_name);
    setShowDetails(false);
  };

  const handleClear = () => {
    setCurrentSkill(null);
    setShowDetails(false);
    setInputValue("");
  };

  const handleLocation = () => {
    setShowDetails(true);
  };

  const selectedGem = Object.values(gems).find(
    gem => gem.display_name?.toLowerCase() === (inputValue || "").toLowerCase()
  );

  const radarData = selectedGem
    ? (() => {
      const level1 = selectedGem.per_level?.["1"];

      return {
        labels: ["Mana", "Life", "Int", "Str", "Dex"],
        datasets: [
          {
            label: selectedGem.display_name,
            data: [
              level1?.costs?.Mana || 0,
              level1?.costs?.Life || 0,
              level1?.stat_requirements?.int || 0,
              level1?.stat_requirements?.str || 0,
              level1?.stat_requirements?.dex || 0
            ]
          }
        ]
      };
    })()
    : null;

  const selectedImage = getImageForDisplayName(selectedGem?.display_name);

  return (
    <div className="App">
      <title>Path of Exile Skills Calculator</title>
      <header className="App-header">
        <h1 id="title">Path of Exile Skills Calculator</h1>
      </header>

      <div className='App-Component'>
        <AutoCompleteText value={inputValue} onChange={setInputValue} />
        <Button label="Clear" onClick={handleClear} />
      </div>

      <br /><br />
      <Button label="Random" onClick={handleRandom} />
      <Button label="Show Details" onClick={handleLocation} />

      <br /><br /><br /><br />
      

      <img src={selectedImage || logo} className='App-logo' alt='logo' />
      <br /><br />

      {showDetails && radarData && (
        <Box
          sx={{
            border: "2px solid white",
            borderRadius: 3,
            backgroundColor: "rgb(255, 255, 255)",
            p: 2,
            mx: "auto",
            width: {
              xs: "90%",
              sm: "fit-content"
            }
          }}
        >
          <RadarChartComponent data={radarData} />
        </Box>
      )}

    </div>
  );
}



export default App;
