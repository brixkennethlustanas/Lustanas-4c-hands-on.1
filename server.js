const express = require('express');
const app = express();
const PORT = 3000;

app.get('/',(req,res)=>{
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Attendance Form</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
            line-height: 1.6;
        }
        .form-container {
            max-width: 500px;
            margin: 0 auto;
            padding: 20px;
            border: 1px solid #f70a0a;
            border-radius: 5px;
            background-color: #f59404;
        }
        .form-group {
            margin-bottom: 15px;
        }
        label {
            display: block;
            margin-bottom: 5px;
            font-weight: bold;
        }
        input[type="text"] {
            width: 100%;
            padding: 8px;
            border: 1px solid #110e0e;
            border-radius: 4px;
            box-sizing: border-box;
        }
        .attendance-options {
            display: flex;
            gap: 15px;
        }
        .attendance-option {
            display: flex;
            align-items: center;
        }
        .attendance-option input {
            margin-right: 5px;
        }
    </style>
</head>
<body>
    <div class="form-container">
        <h2>Attendance Form</h2>
        <form>
            <div class="form-group">
                <label for="lastName">Last Name:</label>
                <input type="text" id="lastName" name="lastName">
            </div>
            
            <div class="form-group">
                <label for="firstName">First Name:</label>
                <input type="text" id="firstName" name="firstName">
            </div>
            
            <div class="form-group">
                <label for="section">Section:</label>
                <input type="text" id="section" name="section">
            </div>
            
            <div class="form-group">
                <label>Attendance Status:</label>
                <div class="attendance-options">
                    <div class="attendance-option">
                        <input type="radio" id="present" name="attendance" value="present">
                        <label for="present">Present</label>
                    </div>
                    <div class="attendance-option">
                        <input type="radio" id="late" name="attendance" value="late">
                        <label for="late">Late</label>
                    </div>
                </div>
            </div>
        </form>
    </div>
</body>
</html>



`);


    });

app.listen(PORT, ()=>{
    console.log('Server is running on http://localhost:${PORT}');

    });