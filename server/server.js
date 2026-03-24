const express = require('express');
 
const cors = require('cors');
const fs = require('fs');
 
const app = express();
 
app.use(cors());
app.use(express.json());



//Add hall
app.post('/add-hall', (req, res) => {
  const newHall = req.body;
  fs.readFile('venue.json', 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ error: 'Error reading file' });
    }
    const halls = JSON.parse(data);
    halls.push(newHall);
    fs.writeFile('venue.json', JSON.stringify(halls, null, 2), (err) => {
      if (err) {
        return res.status(500).json({ error: 'Error writing file' });
      }
      res.json({ success: true, halls: halls });
    });
  });
});
 
 
//fetch hall
app.get('/halls', (req, res) => {
  fs.readFile('venue.json', 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ error: 'Error reading file' });
    }
    const halls = JSON.parse(data);
    res.json(halls);
  });
});
 
 
//Edit hall
app.put("/edit-hall/:index", (req, res) => {
  const index = parseInt(req.params.index);
  const updatedHall = req.body;
 
  fs.readFile("venue.json", "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({ error: "Error reading file" });
    }
 
    const halls = JSON.parse(data);
 
    if (halls[index] === undefined) {
      return res.status(404).json({ error: "Hall not found" });
    }
 
    halls[index] = updatedHall;
 
    fs.writeFile("venue.json", JSON.stringify(halls, null, 2), (err) => {
      if (err) {
        return res.status(500).json({ error: "Error writing file" });
      }
 
      res.json({ success: true, halls: halls });
    });
  });
});
 


//Delete hall
app.delete("/delete-hall/:index", (req, res) => {
  const index = parseInt(req.params.index);
 
  fs.readFile("venue.json", "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({ error: "Error reading file" });
    }
 
    const halls = JSON.parse(data);
 
    if (halls[index] === undefined) {
      return res.status(404).json({ error: "Hall not found" });
    }
 
    halls.splice(index, 1);
 
    fs.writeFile("venue.json", JSON.stringify(halls, null, 2), (err) => {
      if (err) {
        return res.status(500).json({ error: "Error writing file" });
      }
      res.json({ success: true, halls: halls });
    });
 
  });
});







// Start the server
const port = 1337;
 
app.listen(port, () => {
 console.log(`Server is running on ${port}`);
});
 
 