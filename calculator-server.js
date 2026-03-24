const express = require('express');
const app = express();
const PORT = 8080;

app.get('/calc/:op/:num1/:num2', (req, res) => {
    const { op, num1, num2 } = req.params;

    const number1 = Number(num1);
    const number2 = Number(num2);
    let result;

    switch (op) {
        case 'add':
            result = number1 + number2;
            res.send(`შედეგი არის ${result}`);
            break;
        case 'minus':
            result = number1 - number2;
            res.send(`შედეგი არის ${result}`);
            break;
        case 'multi':
            result = number1 * number2;
            res.send(`შედეგი არის ${result}`);
            break;
        default:
            res.send('არასწორი ოპერაცია');
    }
});

app.listen(PORT, () => {
    console.log(`სერვერი მუშაობს პორტზე ${PORT}`);
});