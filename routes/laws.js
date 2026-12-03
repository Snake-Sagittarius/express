var express = require('express');
var router = express.Router();
const request = require('request');

router.get('/', async (req, res) => {
    const options = {
        url: 'https://laws.e-gov.go.jp/api/2/laws',
        qs: {
            limit: 5 // 取得件数
        }
    };

    request(options, function (error, response, body) {
        if (!error && response.statusCode == 200) {
            const data = JSON.parse(body);
            res.json(data);
        } else {
            res.status(response ? response.statusCode : 500).json({
                error: error ? error.message : '法令APIの取得に失敗しました'
            });
        }
    });
});

module.exports = router;